import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import type { TypeByRole } from "../types";
import config from "../config";

const auth = (...roles: TypeByRole[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = req.headers.authorization?.startsWith("Bearer ")
                ? req.headers.authorization.split(" ")[1]
                : req.headers.authorization;

            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized Access!!!"
                });
            }

            const decode = jwt.verify(token, config.jwt_secret) as {
                id: number;
                role: TypeByRole;
            };

            if (roles.length && !roles.includes(decode.role)) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden!!!"
                });
            }

            req.user = decode;
            next();

        } catch (error) {
            (error as any).status = 401;
            next(error);
        }
    };
};

export default auth;