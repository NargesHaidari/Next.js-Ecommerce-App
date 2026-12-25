import crypto from "node:crypto"

import Token from "@/models/Token"

function hash(token) {
  return crypto.createHash("sha256").update(token).digest("hex")
}

export async function createToken(userId, type, minutes) {
  const token = crypto.randomBytes(32).toString("hex")

  // Only the hash is stored, so a leaked database cannot be used to open the links
  await Token.deleteMany({ userId, type })
  await Token.create({ userId, type, hash: hash(token), expiresAt: new Date(Date.now() + minutes * 60000) })

  return token
}

export function findToken(token, type) {
  return Token.findOne({ hash: hash(token), type, expiresAt: { $gt: new Date() } })
}