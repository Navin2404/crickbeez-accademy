import { z } from "zod";

export const captainCreateSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(1, "Name is required")
      .max(100, "Name must be at most 100 characters long"),
    email: z
      .string()
      .email("Invalid email address")
      .max(100, "Email must be at most 100 characters long"),
    phone: z
      .string()
      .min(10, "Phone number must be at least 10 digits")
      .max(15, "Phone number must be at most 15 digits long"),
    dob: z
      .string()
      .refine((val) => !isNaN(Date.parse(val)), {
        message: "Date of Birth must be a valid date",
      }),
    father_name: z
      .string()
      .min(1, "Father's name is required")
      .max(100, "Father's name must be at most 100 characters long"),
    alternate_contact: z
      .string()
      .min(10, "Alternate contact number must be at least 10 digits")
      .max(15, "Alternate contact number must be at most 15 digits long"),
    player_type: z
      .string()
      .min(1, "Player type is required")
      .max(50, "Player type must be at most 50 characters long"),
    shirt_size: z
      .string()
      .min(1, "Shirt size is required")
      .max(10, "Shirt size must be at most 10 characters long"),
    jersey_number: z
      .number()
      .int("Jersey number must be an integer")
      .positive("Jersey number must be positive")
      .max(99, "Jersey number must be at most 99"),
    transaction_id: z
      .string()
      .min(1, "Transaction ID is required")
      .max(100, "Transaction ID must be at most 100 characters long"),
    transaction_image: z
      .string()
      .url("Transaction image must be a valid URL")
      .optional(),
      experience: z
      .string()
      .min(1, "Experience is required")
      .max(500, "Experience must be at most 500 characters long"), // New field for experience
  }),
});

export const captainUpdateSchema = z.object({
    body: z.object({
      name: z
        .string()
        .min(1, "Name is required")
        .max(100, "Name must be at most 100 characters long")
        .optional(),
      email: z
        .string()
        .email("Invalid email address")
        .max(100, "Email must be at most 100 characters long")
        .optional(),
      phone: z
        .string()
        .min(10, "Phone number must be at least 10 digits")
        .max(15, "Phone number must be at most 15 digits long")
        .optional(),
      dob: z
        .string()
        .refine((val) => !isNaN(Date.parse(val)), {
          message: "Date of Birth must be a valid date",
        })
        .optional(),
      father_name: z
        .string()
        .min(1, "Father's name is required")
        .max(100, "Father's name must be at most 100 characters long")
        .optional(),
      alternate_contact: z
        .string()
        .min(10, "Alternate contact number must be at least 10 digits")
        .max(15, "Alternate contact number must be at most 15 digits long")
        .optional(),
      player_type: z
        .string()
        .min(1, "Player type is required")
        .max(50, "Player type must be at most 50 characters long")
        .optional(),
      shirt_size: z
        .string()
        .min(1, "Shirt size is required")
        .max(10, "Shirt size must be at most 10 characters long")
        .optional(),
      jersey_number: z
        .number()
        .int("Jersey number must be an integer")
        .positive("Jersey number must be positive")
        .max(99, "Jersey number must be at most 99")
        .optional(),
      transaction_id: z
        .string()
        .min(1, "Transaction ID is required")
        .max(100, "Transaction ID must be at most 100 characters long")
        .optional(),
      transaction_image: z
        .string()
        .url("Transaction image must be a valid URL")
        .optional(),
        experience: z
        .string()
        .min(1, "Experience is required")
        .max(500, "Experience must be at most 500 characters long")
        .optional(),  
    }),
  });
  