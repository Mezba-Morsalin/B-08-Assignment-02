import { pool } from "../../db";
import type { IBooking } from "./booking.interface";

const createBookingIntoDB = async (payload: IBooking, userId: number) => {
    const { event_id, tickets_booked } = payload;

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const eventResult = await client.query(`
            SELECT * FROM events WHERE id=$1
            FOR UPDATE
        `, [event_id]);

        if (eventResult.rows.length === 0) {
            throw Object.assign(new Error("Event not found"), {
                status: 404
            });
        }

        const event = eventResult.rows[0];

        if (event.organizer_id === userId) {
            throw Object.assign(new Error("Organizer cannot book own event"), {
                status: 403
            });
        }

        if (new Date(event.date) < new Date()) {
            throw Object.assign(new Error("Event date has already passed"), {
                status: 400
            });
        }

        if (event.available_seats < tickets_booked) {
            throw Object.assign(new Error("Insufficient available seats"), {
                status: 400
            });
        }

        const total_price = Number(event.price) * tickets_booked;

        await client.query(`
            UPDATE events
            SET available_seats = available_seats - $1,
            updated_at = NOW()
            WHERE id=$2
        `, [tickets_booked, event_id]);

        const result = await client.query(`
            INSERT INTO bookings
            (event_id, attendee_id, tickets_booked, total_price, status)
            VALUES ($1, $2, $3, $4, 'confirmed')
            RETURNING *
        `, [event_id, userId, tickets_booked, total_price]);

        await client.query("COMMIT");

        return result;

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
};


const getBookingsFromDB = async(userId : number) => {
     const result = await pool.query(`
        SELECT
            b.id,
            json_build_object(
                'id', e.id,
                'title', e.title,
                'date', e.date,
                'location', e.location
            ) AS event,
            b.tickets_booked,
            b.total_price,
            b.status,
            b.created_at
        FROM bookings AS b
        JOIN events AS e
        ON b.event_id = e.id
        WHERE b.attendee_id = $1
        ORDER BY b.created_at DESC
    `, [userId]);

    return result;
}

export const bookingService = {
    createBookingIntoDB,
    getBookingsFromDB
}