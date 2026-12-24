import dns from "node:dns"
import mongoose from "mongoose"

dns.setServers(["8.8.8.8", "1.1.1.1"])

const cache = globalThis.mongoose ?? (globalThis.mongoose = { conn: null, promise: null })

export async function connectDB() {
  if (cache.conn) return cache.conn
  if (!cache.promise) cache.promise = mongoose.connect(process.env.MONGODB_URI)

  try {
    cache.conn = await cache.promise
  } catch (error) {
    cache.promise = null
    throw error
  }

  return cache.conn
}