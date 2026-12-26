import mongoose from "mongoose"

import { categories } from "@/lib/categories"

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, enum: categories.map((item) => item.slug), required: true },
    image: { type: String, required: true },
    stock: { type: Number, default: 20, min: 0 },
    rating: {
      rate: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
)

// Reuse the compiled model on hot reload, otherwise Mongoose throws OverwriteModelError
export default mongoose.models.Product || mongoose.model("Product", schema)
