import { auth } from "@/auth"
import { connectDB } from "@/lib/mongodb"
import { checkoutSchema } from "@/lib/schemas"
import { getProduct } from "@/lib/products"
import Order from "@/models/Order"

export async function POST(req) {
  const session = await auth()
  if (!session) return Response.json({ error: "Login required" }, { status: 401 })

  const parsed = checkoutSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0].message }, { status: 400 })

  const { items, address } = parsed.data

  // Prices are read again from the database so the browser can never set its own price
  const products = await Promise.all(items.map((item) => getProduct(item.id)))

  const lines = []
  for (let i = 0; i < items.length; i++) {
    const product = products[i]
    if (!product) return Response.json({ error: "A product in your cart is no longer available" }, { status: 400 })
    if (product.stock < items[i].qty) {
      const left = product.stock === 0 ? "is sold out" : `has only ${product.stock} left`
      return Response.json({ error: `${product.title} ${left}` }, { status: 400 })
    }

    lines.push({
      productId: product.id,
      title: product.title,
      image: product.image,
      price: Math.round(product.price * 100),
      qty: items[i].qty,
    })
  }

  const total = lines.reduce((sum, line) => sum + line.price * line.qty, 0)

  await connectDB()
  const order = await Order.create({ userId: session.user.id, total, address, items: lines })

  return Response.json({ id: order.id })
}
