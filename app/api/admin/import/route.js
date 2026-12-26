import { getAdmin } from "@/lib/admin"
import { connectDB } from "@/lib/mongodb"
import Product from "@/models/Product"

const slugs = {
  "men's clothing": "men",
  "women's clothing": "women",
  jewelery: "jewelry",
  electronics: "electronics",
}

export async function POST() {
  if (!(await getAdmin())) return Response.json({ error: "Not allowed" }, { status: 403 })

  await connectDB()
  if ((await Product.countDocuments()) > 0) return Response.json({ error: "Products already exist" }, { status: 409 })

  const res = await fetch("https://fakestoreapi.com/products")
  if (!res.ok) return Response.json({ error: "Could not load the sample products" }, { status: 502 })

  const sample = await res.json()

  await Product.insertMany(
    sample.map((item) => ({
      title: item.title,
      description: item.description,
      price: item.price,
      category: slugs[item.category],
      image: item.image,
      stock: 20,
      rating: item.rating,
    }))
  )

  return Response.json({ count: sample.length })
}
