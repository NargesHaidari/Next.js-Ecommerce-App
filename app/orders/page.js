import Link from "next/link"
import Image from "next/image"
import { redirect } from "next/navigation"

import { auth } from "@/auth"
import { connectDB } from "@/lib/mongodb"
import Order from "@/models/Order"
import { money } from "@/lib/money"
import { statusLabels } from "@/lib/status"
import { getAdmin } from "@/lib/admin"
import SignOutButton from "@/components/SignOutButton"

export const metadata = { title: "My orders" }

const styles = {
  page: "mx-auto max-w-4xl px-5 py-12",
  head: "mb-8 flex flex-wrap items-center justify-between gap-4",
  title: "text-4xl font-bold tracking-tight",
  hello: "mt-1 opacity-70",
  empty: "rounded-3xl bg-white p-12 text-center dark:bg-white/5",
  list: "flex flex-col gap-4",
  order: "rounded-3xl bg-white p-6 dark:bg-white/5",
  orderHead: "flex flex-wrap items-center justify-between gap-3",
  orderId: "font-semibold",
  date: "text-sm opacity-60",
  badge: "rounded-full bg-primary px-3 py-1 text-xs font-bold text-dark",
  badgePending: "rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-dark",
  actions: "flex flex-wrap items-center gap-3",
  adminLink: "rounded-full border border-dark/20 px-5 py-2 text-sm font-semibold transition hover:bg-primary-light hover:text-dark dark:border-background/30 dark:hover:bg-primary",
  thumbs: "mt-4 flex flex-wrap gap-2",
  thumb: "relative size-14 rounded-xl bg-white",
  thumbImage: "object-contain p-1",
  orderFoot: "mt-4 flex items-center justify-between",
  total: "text-lg font-bold",
  payLink: "rounded-full bg-dark px-5 py-2 text-sm font-semibold text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
}

export default async function Orders() {
  const session = await auth()
  if (!session) redirect("/login?next=/orders")

  const admin = await getAdmin()

  await connectDB()
  const orders = await Order.find({ userId: session.user.id }).sort({ createdAt: -1 }).lean()

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>My orders</h1>
          <p className={styles.hello}>Signed in as {session.user.name}</p>
        </div>
        <div className={styles.actions}>
          {admin && (
            <Link href="/admin" className={styles.adminLink}>
              Admin panel
            </Link>
          )}
          <SignOutButton />
        </div>
      </div>

      {orders.length === 0 ? (
        <div className={styles.empty}>
          <p>No orders yet.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {orders.map((order) => (
            <div key={String(order._id)} className={styles.order}>
              <div className={styles.orderHead}>
                <div>
                  <p className={styles.orderId}>Order #{String(order._id).slice(-8).toUpperCase()}</p>
                  <p className={styles.date}>{order.createdAt.toLocaleDateString("en-US", { dateStyle: "medium" })}</p>
                </div>
                <span className={order.status === "PENDING" ? styles.badgePending : styles.badge}>{statusLabels[order.status]}</span>
              </div>

              <div className={styles.thumbs}>
                {order.items.map((item) => (
                  <div key={item.productId} className={styles.thumb}>
                    <Image src={item.image} alt={item.title} fill sizes="56px" className={styles.thumbImage} />
                  </div>
                ))}
              </div>

              <div className={styles.orderFoot}>
                <span className={styles.total}>{money(order.total / 100)}</span>
                {order.status === "PENDING" && (
                  <Link href={`/pay/${order._id}`} className={styles.payLink}>
                    Pay now
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
