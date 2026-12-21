import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req, { params }) {
  const { id } = await params

  const session = await auth()
  if (!session) return Response.json({ error: "Login required" }, { status: 401 })

  // Test gateway: approves instantly. Swap this update for the real gateway verification
  const paid = await prisma.order.updateMany({
    where: { id, userId: session.user.id, status: "PENDING" },
    data: { status: "PAID", paidAt: new Date() },
  })

  if (paid.count === 0) return Response.json({ error: "Order not found" }, { status: 404 })

  return Response.json({ ok: true })
}
