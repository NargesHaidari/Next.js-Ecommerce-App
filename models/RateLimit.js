import mongoose from "mongoose"

const schema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
})

// Reuse the compiled model on hot reload, otherwise Mongoose throws OverwriteModelError
export default mongoose.models.RateLimit || mongoose.model("RateLimit", schema)