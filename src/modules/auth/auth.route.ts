import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router()

router.post("/signup", authController.createUser)
router.post("/login", authController.loginUser)
router.get("/users", authController.getUser)
router.post("/refresh-token", authController.refreshToken);

export const authRoute = router