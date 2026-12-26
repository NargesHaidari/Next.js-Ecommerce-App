import { getAdmin } from "@/lib/admin"
import { connectDB } from "@/lib/mongodb"
import { productSchema } from "@/lib/schemas"
import Product from "@/models/Product"

export async function POST(req) {
  if (!(await getAdmin())) return Response.json({ error: "Not allowed" }, { status: 403 })

  const parsed = productSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0].message }, { status: 400 })

  await connectDB()
  const product = await Product.create(parsed.data)

  return Response.json({ id: product.id })
}
