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

const updateEventIntoDB = async (payload : Partial<IEvent>, id : string, organizerId : number) => {
    const {title, description, category, date, location, total_seats, price} = payload
    
    const eventResult = await pool.query(`
        SELECT * FROM events WHERE id=$1
        `,[id]
    )

    const event = eventResult.rows[0]

    if (!event) {
        throw Object.assign(new Error("Event not found"), {
            status: 404
        });
    }

    if (event.organizer_id !== organizerId) {
        throw Object.assign(new Error("You are not the owner of this event"), {
            status: 403
    });
}

    let availableSeats = null;

    if(total_seats !== undefined) {
        const soldTickets = await pool.query(`
            SELECT COALESCE(SUM(tickets_booked), 0) AS sold
            FROM bookings
            WHERE event_id = $1 AND status = 'confirmed'
        `, [id])

        const sold = Number(soldTickets.rows[0].sold)

        if (total_seats < sold) {
            throw Object.assign(new Error("Total seats cannot be less than sold tickets"), {
                status: 400
            });
        }

        availableSeats = total_seats - sold
    }

    const result = await pool.query(`
        UPDATE events
        SET
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        category = COALESCE($3, category),
        date = COALESCE($4, date),
        location = COALESCE($5, location),
        total_seats = COALESCE($6, total_seats),
        available_seats = COALESCE($7, available_seats),
        price = COALESCE($8, price),
        updated_at = NOW()

        WHERE id = $9
        RETURNING *

        `,[title ?? null, description ?? null, category ?? null, date ?? null, location ?? null, total_seats ?? null, availableSeats, price ?? null, id])

        return result.rows[0]
}

const deleteEventFromDB = async (id : string, userId : number) => {
    const client = await pool.connect()
    
    try {
        await client.query("BEGIN")

        const eventResult = await client.query(`
            SELECT * FROM events
            WHERE id=$1
            FOR UPDATE
            `, [id])

        if (eventResult.rows.length === 0) {
            throw Object.assign(new Error("Event not found"), {
                status : 404
            });
        }

        const event = eventResult.rows[0]

        if(Number(event.organizer_id) !== userId) {
            throw Object.assign(new Error("You are not the owner of this event"), {
                status : 403
            })
        }

        const bookingResult = await client.query(`
            SELECT * FROM bookings
            WHERE event_id=$1
            AND status = 'confirmed'
            `,[id])

        if (bookingResult.rows.length > 0) {
            throw Object.assign(new Error("Cannot delete event with confirmed bookings"), {
                status : 400
            })
        }

        const result = await client.query(`
            DELETE FROM events
            WHERE id=$1
            RETURNING *
            `,[id])

        await client.query("COMMIT")

        return result
    } catch (error) {
        await client.query("ROLLBACK")
        throw error
    }
    finally {
        client.release()
    }
}

export const eventServices = {
    createEventIntoDB,
    getEventFromDB,
    getSingleEventFromDB,
    updateEventIntoDB,
    deleteEventFromDB
}