import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, "Username is required.")
    .max(100, "Invalid username.")
    .toLowerCase(),

  password: z
    .string()
    .min(1, "Password is required.")
    .refine(
      (value) =>
        Buffer.byteLength(value, "utf8") <= 72,
      "Invalid password."
    ),
}).strict();

export const createClientSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Client name is required.")
    .max(150),

  companyName: z
    .string()
    .trim()
    .max(200)
    .optional(),

  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3)
    .max(100)
    .regex(
      /^[a-z0-9._-]+$/,
      "Username contains invalid characters."
    ),

  password: z
    .string()
    .min(12)
    .refine(
      (value) =>
        Buffer.byteLength(value, "utf8") <= 72,
      "Password must not exceed 72 bytes."
    ),
}).strict();

export type LoginInput =
  z.infer<typeof loginSchema>;

export type CreateClientInput =
  z.infer<typeof createClientSchema>;
