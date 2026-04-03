import { z } from "zod";

export const adminLoginSchema = z.object({
    body: z.object({
        // product_id:z.string(),
    }),
});

export const adminRegisterSchema = z.object({
    body: z.object({
        name: z.string(),
        email: z.string().email(),
        password: z.string(),
        status: z.boolean(),
    }),
});

export const adminUpdateSchema = z.object({
    body: z.object({
        name: z.string(),
        email: z.string().email(),
        status: z.boolean(),
        phone : z.string()
    }),
});