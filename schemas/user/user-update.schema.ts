import { z } from "zod";

export const updateUserSchema = z.object({
    id: z.string().cuid("ID user gak valdi"),
    name: z.string().min(2, "nama pendek amat cuman 1 karakter, minimal 2 lah"),
    email: z.string().email("Email ga valdi"),
    password: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || v.length > 8, "password minimal 8 karakter kek"),
});

export type UpdateUserInput = z.infer<typeof updateUserSchema>;