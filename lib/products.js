import mongoose from "mongoose"

import { connectDB } from "@/lib/mongodb"
import Product from "@/models/Product"

// Client components cannot receive ObjectId values, so every product leaves here as a plain object
function plain(doc) {
  return {
    id: String(doc._id),
    title: doc.title,
    description: doc.description,
    price: doc.price,
    category: doc.category,
    image: doc.image,
    stock: doc.stock,
    rating: doc.rating,
  }
}

export async function getProducts(category) {
  await connectDB()
  const docs = await Product.find(category ? { category } : {}).sort({ createdAt: -1 }).lean()
  return docs.map(plain)
}

export async function getProduct(id) {
  if (!mongoose.isValidObjectId(id)) return null

  await connectDB()
  const doc = await Product.findById(id).lean()
  return doc ? plain(doc) : null
}

export async function getBestsellers() {
  await connectDB()
  const docs = await Product.find().sort({ "rating.count": -1 }).limit(4).lean()
  return docs.map(plain)
}
