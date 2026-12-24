import bcrypt from "bcryptjs"

import { connectDB } from "@/lib/mongodb"
import User from "@/models/User"

export async function POST(req) {
  const { name, email, password } = await req.json()

  if (!name || !email?.includes("@") || !password || password.length < 8) {
    return Response.json({ error: "Enter your name, a valid email and a password of 8+ characters" }, { status: 400 })
  }

  await connectDB()

  const exists = await User.findOne({ email: email.toLowerCase() })
  if (exists) {
    return Response.json({ error: "This email already has an account" }, { status: 409 })
  }

  await User.create({ name, email, password: await bcrypt.hash(password, 10) })

  return Response.json({ ok: true }, { status: 201 })
}