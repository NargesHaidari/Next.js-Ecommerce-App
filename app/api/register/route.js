import bcrypt from "bcryptjs"

import { connectDB } from "@/lib/mongodb"
import { clientIp, tooMany } from "@/lib/limit"
import { registerSchema } from "@/lib/schemas"
import User from "@/models/User"

export async function POST(req) {
  if (await tooMany(`register:${clientIp(req)}`, 5, 3600)) {
    return Response.json({ error: "Too many attempts, try again later" }, { status: 429 })
  }

  const parsed = registerSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const { name, email, password } = parsed.data

  await connectDB()

  const exists = await User.findOne({ email })
  if (exists) {
    return Response.json({ error: "This email already has an account" }, { status: 409 })
  }

  await User.create({ name, email, password: await bcrypt.hash(password, 10) })

  return Response.json({ ok: true }, { status: 201 })
}