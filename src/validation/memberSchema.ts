import { z } from "zod";

export const memberSchema = z.object({
    name: z.string().min(2,"Le nom doit contenir au moins 2 caractères"),
    email:z.string().email("Email invalide"),
    role: z.string().min(1,"Role requis"),
});

export type MemberSchema = z.infer<typeof memberSchema>;
