import { z } from "zod"

const email = z.string().trim().toLowerCase().email("Enter a valid email").max(100, "Email is too long")

// bcrypt only reads the first 72 bytes, so a longer password adds nothing
const password = z.string().min(8, "Password must be at least 8 characters").max(72, "Password is too long")

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(60, "Name is too long"),
  email,
  password,
})

export const loginSchema = z.object({
  email,
  password: z.string().min(1).max(72),
})

export const emailSchema = z.object({ email })

export const resetSchema = z.object({
  token: z.string().min(1),
  password,
})

export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.number().int().positive(),
        qty: z.number().int().min(1).max(20),
      })
    )
    .min(1)
    .max(50),
})