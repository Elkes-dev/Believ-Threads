import { z } from "zod";


export const registerSchema = z.object({

    username: z.string().min(2),
    pseudo: z.string().min(2),
    email: z.string(),
    password: z.string().min(3).max(20),
});

