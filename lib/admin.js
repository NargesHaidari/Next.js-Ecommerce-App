import { auth } from "@/auth"
import { connectDB } from "@/lib/mongodb"
import User from "@/models/User"

export async function getAdmin() {
  const session = await auth()
  if (!session) return null

  // The role is read from the database so a removed admin loses access immediately
  await connectDB()
  const user = await User.findById(session.user.id).select("role").lean()

  return user && user.role === "admin" ? session : null
}
