import mongoose from "mongoose"

import { getAdmin } from "@/lib/admin"
import { connectDB } from "@/lib/mongodb"
import { productSchema } from "@/lib/schemas"
import Product from "@/models/Product"

export async function PATCH(req, { params }) {
  const { id } = await params

  if (!(await getAdmin())) return Response.json({ error: "Not allowed" }, { status: 403 })
  if (!mongoose.isValidObjectId(id)) return Response.json({ error: "Product not found" }, { status: 404 })

  const parsed = productSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0].message }, { status: 400 })

  await connectDB()
  const updated = await Product.findByIdAndUpdate(id, parsed.data)
  if (!updated) return Response.json({ error: "Product not found" }, { status: 404 })

  return Response.json({ ok: true })
}

export async function DELETE(req, { params }) {
  const { id } = await params

  if (!(await getAdmin())) return Response.json({ error: "Not allowed" }, { status: 403 })
  if (!mongoose.isValidObjectId(id)) return Response.json({ error: "Product not found" }, { status: 404 })

  await connectDB()
  await Product.findByIdAndDelete(id)

  return Response.json({ ok: true })
}
