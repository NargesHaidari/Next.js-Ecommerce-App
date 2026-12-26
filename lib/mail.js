import nodemailer from "nodemailer"

import { createToken } from "@/lib/tokens"
import { money } from "@/lib/money"

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_PORT === "465",
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
})

function sendMail(to, subject, text) {
  return transport.sendMail({ from: process.env.MAIL_FROM, to, subject, text })
}

export async function sendVerifyMail(user) {
  const token = await createToken(user.id, "verify", 1440)

  return sendMail(
    user.email,
    "Verify your ShikShop email",
    `Hi ${user.name},\n\nConfirm your email to activate your account:\n${process.env.APP_URL}/verify?token=${token}\n\nThis link works for 24 hours.`
  )
}

export async function sendResetMail(user) {
  const token = await createToken(user.id, "reset", 60)

  return sendMail(
    user.email,
    "Reset your ShikShop password",
    `Hi ${user.name},\n\nChoose a new password here:\n${process.env.APP_URL}/reset?token=${token}\n\nThis link works for 1 hour. If you did not ask for it, ignore this email.`
  )
}

export function sendOrderMail(to, order) {
  const code = String(order._id).slice(-8).toUpperCase()
  const lines = order.items.map((item) => `${item.qty} x ${item.title} - ${money((item.price * item.qty) / 100)}`)

  const { fullName, line1, city, postalCode, country } = order.address
  const body = [
    `Thank you for your order #${code}!`,
    "",
    ...lines,
    "",
    `Total: ${money(order.total / 100)}`,
    "",
    "Shipping to:",
    fullName,
    line1,
    `${city} ${postalCode}`,
    country,
  ]

  return sendMail(to, `Your ShikShop order #${code}`, body.join("\n"))
}
