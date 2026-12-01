
import express, { type Application, type Request, type Response } from "express";
import logger from "./middleware/logger";
import { authRoute } from "./modules/auth/auth.route";
import { eventRoute } from "./modules/event/event.route";
import { bookingRoute } from "./modules/booking/booking.route";
import globalErrorHandler from "./middleware/globalErrorHandler";

const app: Application = express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use(logger);

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "This is Express Root Route",
    });
});

// All Routes
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/events", eventRoute);
app.use("/api/v1/bookings", bookingRoute);

// Not Found Handler
app.use((req, res, next) => {
    next(Object.assign(new Error("Route Not Found"), {
        status: 404
    }));
});

// Global Error Handler (Always Last)
app.use(globalErrorHandler);

export default app;
