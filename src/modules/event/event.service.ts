import type { Request, Response } from "express";
import { pool } from "../../db";
import type { IEvent } from "./event.interface";

const createEventIntoDB = async (payload : IEvent, organizerId: number) => {
    const {title, description, category, date, location, total_seats, price } = payload

    const result = await pool.query(`
        INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
        `, [title, description, category, date, location, total_seats, total_seats, price, organizerId]);

        return result
}

const getEventFromDB = async (search?: string) => {
    const result = await pool.query(`
        SELECT * FROM events
        WHERE title ILIKE $1 OR description ILIKE $1
        ORDER BY created_at DESC
    `, [`%${search || ""}%`]);

    return result.rows;
};

const getSingleEventFromDB = async (id : string) => {
    const result = await pool.query(`
        SELECT 
            events.*,
            json_build_object(
                'id', users.id,
                'name', users.name,
                'email', users.email
            ) AS organizer
        FROM events
        JOIN users ON events.organizer_id = users.id
        WHERE events.id = $1
    `, [id]);
    return result.rows[0]
}

export const eventServices = {
    createEventIntoDB,
    getEventFromDB,
    getSingleEventFromDB
}