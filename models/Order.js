import mongoose from "mongoose"

const item = new mongoose.Schema(
  { productId: String, title: String, image: String, price: Number, qty: Number },
  { _id: false }
)

const address = new mongoose.Schema(
  { fullName: String, phone: String, line1: String, city: String, postalCode: String, country: String },
  { _id: false }
)

const schema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    status: { type: String, enum: ["PENDING", "PAID", "SHIPPED", "DELIVERED"], default: "PENDING" },
    total: { type: Number, required: true },
    paidAt: Date,
    address,
    items: [item],
  },
  { timestamps: true }
)

// Reuse the compiled model on hot reload, otherwise Mongoose throws OverwriteModelError
export default mongoose.models.Order || mongoose.model("Order", schema)
