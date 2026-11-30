import type { Request, Response } from "express";
import { eventServices } from "./event.service";
import sendResponse from "../../utils/sendResponse";

const createEvent = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            throw Object.assign(new Error("Unauthorized"), {
                status: 401
            });
        }

        const organizerId = req.user.id;

        const result = await eventServices.createEventIntoDB(req.body, organizerId);

        sendResponse(res, {
            status: 201,
            success: true,
            message: "Event created successfully",
            data: result.rows[0]
        });

    } catch (error: any) {
        sendResponse(res, {
            status: error.status || 500,
            success: false,
            message: error.message || "Something went wrong"
        });
    }
};

const getEvent = async (req: Request, res: Response) => {
    try {
        const result = await eventServices.getEventFromDB(req.query.search as string);

        sendResponse(res, {
            status: 200,
            success: true,
            message: "Events retrieved successfully",
            data: result
        });

    } catch (error: any) {
        sendResponse(res, {
            status: error.status || 500,
            success: false,
            message: error.message || "Something went wrong"
        });
    }
};

const getSingleEvent = async (req: Request, res: Response) => {
    try {
        const {id} = req.params
        const result = await eventServices.getSingleEventFromDB(id as string);

            if (!result) {
        throw Object.assign(new Error("Event not found"), {
            status: 404
        });
    }

        sendResponse(res, {
            status: 200,
            success: true,
            message: "Event retrieved successfully",
            data: result
        });

    } catch (error: any) {
        sendResponse(res, {
            status: error.status || 500,
            success: false,
            message: error.message || "Something went wrong"
        });
    }
};

const updateEvent = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            throw Object.assign(new Error("Unauthorized"), {
                status: 401
            });
        }

        const {id} = req.params
        const organizerId = req.user.id

        const result = await eventServices.updateEventIntoDB(req.body, id as string, organizerId)

        sendResponse(res, {
            status: 200,
            success: true,
            message: "Event updated successfully",
            data: result
        });
    } catch (error :any) {
        sendResponse(res, {
            status: error.status || 500,
            success: false,
            message: error.message || "Something went wrong"
        });
    }
}

const deleteEvent = async (req: Request, res: Response) => {
    try {
        const {id} = req.params
        const userId = req.user?.id as number

        await eventServices.deleteEventFromDB(id as string, userId);

        sendResponse(res, {
            status: 200,
            success: true,
            message: "Event deleted successfully",
            data: null
        });
    } catch (error : any) {
        sendResponse(res, {
            status: error.status || 500,
            success: false,
            message: error.message || "Something went wrong",
            data: null
        });
    }
}

export const eventController = {
    createEvent,
    getEvent,
    getSingleEvent,
    updateEvent,
    deleteEvent
}