import { connectDB } from "@/lib/mongodb"
import RateLimit from "@/models/RateLimit"

export function clientIp(req) {
  // Behind a proxy the real address is the first entry of x-forwarded-for
  const forwarded = req.headers.get("x-forwarded-for")
  return forwarded ? forwarded.split(",")[0].trim() : "local"
}

export async function tooMany(key, max, seconds) {
  await connectDB()

  // Mongo deletes expired rows only about once a minute, so an expired window is cleared here
  await RateLimit.deleteOne({ key, expiresAt: { $lte: new Date() } })

  const row = await RateLimit.findOneAndUpdate(
    { key },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(Date.now() + seconds * 1000) } },
    { upsert: true, returnDocument: "after" }
  )

  return row.count > max
}