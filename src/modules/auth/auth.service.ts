import bcrypt from "bcryptjs";
import type { IUser } from "./auth.interface";
import { pool } from "../../db";
import jwt, { type JwtPayload, type SignOptions } from 'jsonwebtoken';
import config from "../../config";

const createUserIntoDB = async (payload : IUser) => {
    const {name, email, password, role} = payload

    const hashPassword = await bcrypt.hash(password, 10)

    const result = await pool.query(`
        INSERT INTO users (name, email, password, role) VALUES
        ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING *
        `,[name, email, hashPassword, role ?? null]);

        delete result.rows[0].password

        return result
}

const loginUserIntoDB = async (payload : Pick<IUser, "email" | "password">) => {
    const {email, password} = payload;

    const result = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [email])

        const user = result.rows[0]

        if(!user) {
            throw Object.assign(new Error("Invalid email or password"), {
            status: 401
        })
        }

        const isPasswordMatched = await bcrypt.compare(password, user.password)

        if (!isPasswordMatched) {
        throw Object.assign(new Error("Invalid email or password"), {
            status: 401
        })
    }

    const jwtPayload = {
        id : user.id,
        role : user.role,
    }

    const accessToken = jwt.sign(
    jwtPayload,
    config.jwt_secret,
    {
        expiresIn: "15m"
    }
);

// Refresh Token
const refreshToken = jwt.sign(
    jwtPayload,
    config.jwt_refresh_secret,
    {
        expiresIn: "7d"
    }
);
    delete user.password

    return {accessToken, refreshToken, user}
}



const generateAccessToken = async (token: string) => {
    try {
        if (!token) {
            throw new Error("Unauthorized Access!!!");
        }

        const decode = jwt.verify(
            token,
            config.jwt_refresh_secret
        ) as JwtPayload;

        const result = await pool.query(
            `SELECT * FROM users WHERE id=$1`,
            [decode.id]
        );

        const user = result.rows[0];

        if (!user) {
            throw new Error("User Doesn't Exist!!!");
        }

        const jwtPayload = {
            id: user.id,
            role: user.role
        };

        const accessToken = jwt.sign(
            jwtPayload,
            config.jwt_secret,
            { expiresIn: "15m" }
        );

        return { accessToken };

    } catch (error: any) {
        const err = new Error(error.message);
        (err as any).status = 401;
        throw err;
    }
};


const getUserFromDB = async () => {
    const result = await pool.query(`
        SELECT * FROM users
        `)
        return result
}

export const authServices = {
    createUserIntoDB,
    loginUserIntoDB,
    getUserFromDB, 
    generateAccessToken
}