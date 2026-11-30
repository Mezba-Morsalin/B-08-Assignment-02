import { Router } from "express";
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth";
import { roles } from "../../types";

const router = Router()

router.post("/",auth(roles.organizer, roles.attendee), bookingController.createEvent)

export const bookingRoute = router