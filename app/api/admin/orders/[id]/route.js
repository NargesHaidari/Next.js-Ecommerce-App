import mongoose from "mongoose"

import { getAdmin } from "@/lib/admin"
import { connectDB } from "@/lib/mongodb"
import { statusSchema } from "@/lib/schemas"
import Order from "@/models/Order"

export async function PATCH(req, { params }) {
  const { id } = await params

  if (!(await getAdmin())) return Response.json({ error: "Not allowed" }, { status: 403 })
  if (!mongoose.isValidObjectId(id)) return Response.json({ error: "Order not found" }, { status: 404 })

  const parsed = statusSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return Response.json({ error: "Invalid status" }, { status: 400 })

  await connectDB()

  // An unpaid order cannot be shipped, so only paid orders may change status
  const updated = await Order.updateOne({ _id: id, status: { $ne: "PENDING" } }, { status: parsed.data.status })
  if (updated.matchedCount === 0) return Response.json({ error: "Order not found" }, { status: 404 })

  return Response.json({ ok: true })
}
