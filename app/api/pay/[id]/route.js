import mongoose from "mongoose"

import { auth } from "@/auth"
import { connectDB } from "@/lib/mongodb"
import Order from "@/models/Order"

export async function POST(req, { params }) {
  const { id } = await params

  const session = await auth()
  if (!session) return Response.json({ error: "Login required" }, { status: 401 })

  if (!mongoose.isValidObjectId(id)) return Response.json({ error: "Order not found" }, { status: 404 })

  await connectDB()

  // Test gateway: approves instantly. Swap this update for the real gateway verification
  const paid = await Order.updateOne(
    { _id: id, userId: session.user.id, status: "PENDING" },
    { status: "PAID", paidAt: new Date() }
  )

  if (paid.modifiedCount === 0) return Response.json({ error: "Order not found" }, { status: 404 })

  return Response.json({ ok: true })
}