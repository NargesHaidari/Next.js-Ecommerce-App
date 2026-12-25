import mongoose from "mongoose"

const schema = new mongoose.Schema({
  userId: { type: String, required: true },
  type: { type: String, enum: ["verify", "reset"], required: true },
  hash: { type: String, required: true, index: true },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
})

// Reuse the compiled model on hot reload, otherwise Mongoose throws OverwriteModelError
export default mongoose.models.Token || mongoose.model("Token", schema)