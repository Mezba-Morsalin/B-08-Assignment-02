import { Router } from "express";
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth";
import { roles } from "../../types";

const router = Router()

router.post("/",auth(roles.organizer, roles.attendee), bookingController.createBooking)
router.get("/",auth(roles.organizer, roles.attendee), bookingController.getBookings)

export const bookingRoute = router