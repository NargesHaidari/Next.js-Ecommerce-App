import { auth } from "@/auth"
import { connectDB } from "@/lib/mongodb"
import { getProduct } from "@/lib/products"
import Order from "@/models/Order"

export async function POST(req) {
  const session = await auth()
  if (!session) return Response.json({ error: "Login required" }, { status: 401 })

  const { items } = await req.json()
  if (!Array.isArray(items) || items.length === 0) {
    return Response.json({ error: "Cart is empty" }, { status: 400 })
  }

  // Prices are read again from the API so the browser can never set its own price
  const products = await Promise.all(items.map((item) => getProduct(item.id)))

  const lines = []
  for (let i = 0; i < items.length; i++) {
    const qty = Number(items[i].qty)
    if (!products[i] || !Number.isInteger(qty) || qty < 1 || qty > 20) {
      return Response.json({ error: "Invalid cart" }, { status: 400 })
    }
    lines.push({
      productId: products[i].id,
      title: products[i].title,
      image: products[i].image,
      price: Math.round(products[i].price * 100),
      qty,
    })
  }

  const total = lines.reduce((sum, line) => sum + line.price * line.qty, 0)

  await connectDB()
  const order = await Order.create({ userId: session.user.id, total, items: lines })

  return Response.json({ id: order.id })
}