import Link from "next/link"
import Image from "next/image"
import { notFound, redirect } from "next/navigation"
import mongoose from "mongoose"

import { auth } from "@/auth"
import { connectDB } from "@/lib/mongodb"
import Order from "@/models/Order"
import { money } from "@/lib/money"
import PayButton from "@/components/PayButton"

export const metadata = { title: "Payment" }

const styles = {
  page: "px-5 py-12",
  card: "mx-auto w-full max-w-lg rounded-3xl bg-white p-8 dark:bg-white/5",
  title: "text-3xl font-bold tracking-tight",
  hint: "mt-2 text-sm opacity-70",
  lines: "mt-6 flex flex-col gap-3",
  line: "flex items-center gap-3",
  thumb: "relative size-12 shrink-0 rounded-xl bg-white",
  thumbImage: "object-contain p-1",
  lineTitle: "line-clamp-1 flex-1 text-sm",
  lineQty: "text-sm opacity-60",
  linePrice: "text-sm font-semibold",
  total: "mt-6 flex justify-between border-t border-dark/10 pt-4 text-lg font-bold dark:border-background/10",
  address: "mt-6 text-sm leading-relaxed opacity-80",
  demo: "mt-4 text-xs opacity-60",
  actions: "mt-8 flex flex-wrap gap-3",
  primary: "rounded-full bg-dark px-6 py-3 font-semibold text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
  secondary: "rounded-full border border-dark/20 px-6 py-3 font-semibold transition hover:bg-primary-light hover:text-dark dark:border-background/30 dark:hover:bg-primary",
}

export default async function Pay({ params }) {
  const { id } = await params

  const session = await auth()
  if (!session) redirect(`/login?next=/pay/${id}`)

  if (!mongoose.isValidObjectId(id)) notFound()

  await connectDB()

  const order = await Order.findOne({ _id: id, userId: session.user.id }).lean()
  if (!order) notFound()

  const code = String(order._id).slice(-8).toUpperCase()

  if (order.status === "PAID") {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <h1 className={styles.title}>Payment received</h1>
          <p className={styles.hint}>
            Thank you! Order #{code} for {money(order.total / 100)} is confirmed.
          </p>
          <div className={styles.actions}>
            <Link href="/orders" className={styles.primary}>
              View my orders
            </Link>
            <Link href="/products" className={styles.secondary}>
              Keep shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Review and pay</h1>
        <p className={styles.hint}>Order #{code}</p>

        <div className={styles.lines}>
          {order.items.map((item) => (
            <div key={item.productId} className={styles.line}>
              <div className={styles.thumb}>
                <Image src={item.image} alt={item.title} fill sizes="48px" className={styles.thumbImage} />
              </div>
              <span className={styles.lineTitle}>{item.title}</span>
              <span className={styles.lineQty}>×{item.qty}</span>
              <span className={styles.linePrice}>{money((item.price * item.qty) / 100)}</span>
            </div>
          ))}
        </div>

        <div className={styles.total}>
          <span>Total</span>
          <span>{money(order.total / 100)}</span>
        </div>

        {order.address && (
          <p className={styles.address}>
            Shipping to {order.address.fullName}, {order.address.line1}, {order.address.city} {order.address.postalCode}, {order.address.country}
          </p>
        )}

        <PayButton id={String(order._id)} />
        <p className={styles.demo}>Demo store: no real card is charged.</p>
      </div>
    </div>
  )
}
