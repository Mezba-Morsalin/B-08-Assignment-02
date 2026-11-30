import type { Request, Response } from "express";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";

const createEvent = async (req : Request, res : Response) => {
    try {
        const result = ""

        sendResponse(res, {
            status: 201,
            success: true,
            message: "Event created successfully",
            data: result
        });
    } catch (error : any) {
       sendResponse(res, {
            status: error.status || 500,
            success: false,
            message: error.message || "Something went wrong"
        }); 
    }
}

export const bookingController ={
    createEvent
}