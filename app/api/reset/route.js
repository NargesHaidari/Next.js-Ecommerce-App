import bcrypt from "bcryptjs"

import { connectDB } from "@/lib/mongodb"
import { clientIp, tooMany } from "@/lib/limit"
import { findToken } from "@/lib/tokens"
import { resetSchema } from "@/lib/schemas"
import User from "@/models/User"

export async function POST(req) {
  if (await tooMany(`reset:${clientIp(req)}`, 10, 3600)) {
    return Response.json({ error: "Too many attempts, try again later" }, { status: 429 })
  }

  const parsed = resetSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const { token, password } = parsed.data

  await connectDB()
  const row = await findToken(token, "reset")
  if (!row) return Response.json({ error: "This link is invalid or has expired" }, { status: 400 })

  // Opening the link proves the person reads this inbox, so the email counts as verified too
  await User.updateOne({ _id: row.userId }, { password: await bcrypt.hash(password, 10), verified: true })
  await row.deleteOne()

  return Response.json({ ok: true })
}