import { connectDB } from "@/lib/mongodb"
import { clientIp, tooMany } from "@/lib/limit"
import { sendVerifyMail } from "@/lib/mail"
import { emailSchema } from "@/lib/schemas"
import User from "@/models/User"

export async function POST(req) {
  if (await tooMany(`mail:${clientIp(req)}`, 5, 3600)) {
    return Response.json({ error: "Too many attempts, try again later" }, { status: 429 })
  }

  const parsed = emailSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  await connectDB()
  const user = await User.findOne({ email: parsed.data.email })
  if (user && !user.verified) await sendVerifyMail(user)

  // The answer is the same whether or not the account exists
  return Response.json({ ok: true })
}