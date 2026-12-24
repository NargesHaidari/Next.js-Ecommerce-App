import mongoose from "mongoose"

const item = new mongoose.Schema(
  { productId: Number, title: String, image: String, price: Number, qty: Number },
  { _id: false }
)

const schema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    status: { type: String, enum: ["PENDING", "PAID"], default: "PENDING" },
    total: { type: Number, required: true },
    paidAt: Date,
    items: [item],
  },
  { timestamps: true }
)

// Reuse the compiled model on hot reload, otherwise Mongoose throws OverwriteModelError
export default mongoose.models.Order || mongoose.model("Order", schema)