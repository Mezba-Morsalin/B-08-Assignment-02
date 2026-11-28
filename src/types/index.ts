export type TypeMyRole = "attendee" | "organizer"

export const role = {
    attendee: "attendee",
    organizer : "organizer"
} as const


declare global {
    namespace Express {
        interface Request {
            user?: {
                id: number;
                role: string;
            };
        }
    }
}

export {};