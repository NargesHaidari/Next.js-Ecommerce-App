import mongoose from "mongoose"

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    verified: { type: Boolean, default: false },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
)

// Reuse the compiled model on hot reload, otherwise Mongoose throws OverwriteModelError
export default mongoose.models.User || mongoose.model("User", schema)
