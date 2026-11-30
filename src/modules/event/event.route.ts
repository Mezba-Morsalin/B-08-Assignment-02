import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth";
import { roles } from "../../types";

const router = Router()

router.post("/",auth(roles.organizer), eventController.createEvent);
router.get("/", eventController.getEvent);
router.get("/:id", eventController.getSingleEvent);
router.patch("/:id",auth(roles.organizer), eventController.updateEvent);
router.delete("/:id",auth(roles.organizer), eventController.deleteEvent);

export const eventRoute = router 