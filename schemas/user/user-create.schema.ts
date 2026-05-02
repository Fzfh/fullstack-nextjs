import { z } from "zod";

export const createUserSchema = z.object({
    name: z.string().min(2, "minimal 2 karakter kek"),
    email: z.string().trim().email("email gak valdi"),
    password: z.string().min(8, "minimal 8 karakter kek bang"),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;