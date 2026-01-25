import z from "zod";

export const loginSchema = z.object({
    username: z.string().min(1, { message: "Username is required"}),
    password: z.string().min(6, { message: "Password must be at least 6 characters"}),
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
    username: z.string().min(1, { message: "Username is required"}),
    password: z.string().min(6, { message: "Password must be at least 6 characters"}),
    name: z.string().min(1, { message: "Name is required"}),
});

export type RegisterSchema = z.infer<typeof registerSchema>;