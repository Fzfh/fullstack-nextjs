import { z } from "zod";

export const signInSchema = z.object({
    email: z.string().trim().email("Email tidak valdi"),
    password: z.string().min(8, "minimal 8 karakter kek"),
});

export type SignInInput = z.infer<typeof signInSchema>;