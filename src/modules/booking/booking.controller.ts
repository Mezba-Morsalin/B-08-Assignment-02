import type { Request, Response } from "express";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";

const createBooking = async (req : Request, res : Response) => {
    try {
        const userId = req.user?.id as number

        const result = await bookingService.createBookingIntoDB(req.body, userId)

        sendResponse(res, {
            status: 201,
            success: true,
            message: "Tickets booked successfully",
            data: result.rows[0]
        });
    } catch (error : any) {
       sendResponse(res, {
            status: error.status || 500,
            success: false,
            message: error.message || "Something went wrong"
        }); 
    }
}

const getBookings = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id as number

        const result = await bookingService.getBookingsFromDB(userId)
        sendResponse(res, {
            status: 200,
            success: true,
            message: "Bookings retrieved successfully",
            data: result.rows
        });

    } catch (error: any) {

        sendResponse(res, {
            status: 500,
            success: false,
            message: error.message || "Something went wrong",
            data: null
        });
    }
}

const cancelBooking = async (req: Request, res: Response) => {
    try {

        const id = req.params.id as string;

        const userId = req.user?.id as number

        const result = await bookingService.cancelBookingFromDB(id, userId)

     sendResponse(res, {
            status: 200,
            success: true,
            message: "Booking cancelled successfully",
            data: result.rows[0]
        });

    } catch (error: any) {
        sendResponse(res, {
            status: error.status || 500,
            success: false,
            message: error.message || "Something went wrong"
        });
    }
}

export const bookingController ={
    createBooking,
    getBookings,
    cancelBooking
}