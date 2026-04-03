import { z } from "zod";

export const menuCreateSchema = z.object({
  body: z.object({
    menu_name: z
      .string()
      .regex(
        /^[A-Za-z\s]{1,100}$/,
        "must only contain letters and spaces, and be between 1 and 100 characters long"
      ),
    menu_slug: z
      .string()
      .regex(
        /^(?=.{1,100}$)[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "must only contain letters, numbers, hyphen and be between 1 and 100 characters long"
      ),
    menu_description: z
      .string()
      .max(500, { message: "should not exceed more than 500 chars." })
      .optional()
      .nullable(),
    status: z.number().refine((val) => val === 0 || val === 1, {
      message: "must be either active or inactive",
    }),
    menu_position: z.number(),
  }),
});

export const menuUpdateSchema = z.object({
  body: z.object({
    menu_name: z
      .string()
      .regex(
        /^[A-Za-z\s]{1,100}$/,
        "must only contain letters and spaces, and be between 1 and 100 characters long"
      ),
    menu_slug: z
      .string()
      .regex(
        /^(?=.{1,100}$)[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "must only contain letters, numbers, hyphen and be between 1 and 100 characters long"
      ),
    menu_description: z
      .string()
      .max(500, { message: "should not exceed more than 500 chars." })
      .optional()
      .nullable(),
    status: z.number().refine((val) => val === 0 || val === 1, {
      message: "must be either active or inactive",
    }),
    menu_position: z.number(),
  }),
});
