import { Router } from "express";
import { evenController } from "./event.controller";

const router = Router()

router.post("/", evenController.createEvent)

export const eventRoute = router 