import mongoose from "mongoose"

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