import { z } from "zod"

import { categories } from "@/lib/categories"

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

export const addressSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(80, "Name is too long"),
  phone: z.string().trim().min(6, "Enter a phone number").max(25, "Phone number is too long"),
  line1: z.string().trim().min(5, "Enter your street address").max(150, "Address is too long"),
  city: z.string().trim().min(2, "Enter your city").max(60, "City is too long"),
  postalCode: z.string().trim().min(2, "Enter your postal code").max(15, "Postal code is too long"),
  country: z.string().trim().min(2, "Enter your country").max(60, "Country is too long"),
})

export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().regex(/^[a-f0-9]{24}$/),
        qty: z.number().int().min(1).max(20),
      })
    )
    .min(1)
    .max(50),
  address: addressSchema,
})

export const productSchema = z.object({
  title: z.string().trim().min(2, "Enter a title").max(150, "Title is too long"),
  description: z.string().trim().min(1, "Enter a description").max(2000, "Description is too long"),
  price: z.coerce
    .number("Enter a price")
    .positive("Price must be above zero")
    .max(100000, "Price is too high")
    .transform((value) => Math.round(value * 100) / 100),
  category: z.enum(
    categories.map((item) => item.slug),
    "Choose a category"
  ),
  image: z.string().trim().url("Enter a valid image URL").max(500, "Image URL is too long"),
  stock: z.coerce.number("Enter the stock").int("Stock must be a whole number").min(0, "Stock cannot be negative").max(100000, "Stock is too high"),
})

export const statusSchema = z.object({
  status: z.enum(["PAID", "SHIPPED", "DELIVERED"]),
})
