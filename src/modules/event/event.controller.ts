import type { Request, Response } from "express";
import { eventServices } from "./event.service";
import sendResponse from "../../utils/sendResponse";

const createEvent = async (req : Request, res : Response) => {
    try {
        const organizerId = 1;

        const result = await eventServices.createEventIntoDB(req.body, organizerId);
        sendResponse(res, {
            status : 201,
            success : true,
            message : "Event created successfully",
            data : result.rows[0]
        })
    } catch (error : any) {
        sendResponse(res, {
            status : error.status || 500,
            success : false,
            message : error.message || "Something went wrong"
        })
    }
}

export const eventController = {
    createEvent
}