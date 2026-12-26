import { connectDB } from "@/lib/mongodb"
import { money } from "@/lib/money"
import Order from "@/models/Order"
import User from "@/models/User"
import OrderStatus from "@/components/OrderStatus"

export const dynamic = "force-dynamic"

const styles = {
  empty: "rounded-3xl bg-white p-12 text-center dark:bg-white/5",
  list: "flex flex-col gap-4",
  order: "rounded-3xl bg-white p-6 dark:bg-white/5",
  head: "flex flex-wrap items-start justify-between gap-4",
  code: "font-semibold",
  meta: "text-sm opacity-60",
  customer: "mt-4 text-sm leading-relaxed opacity-80",
  items: "mt-4 flex flex-col gap-1 text-sm",
  total: "mt-4 text-lg font-bold",
}

export default async function AdminOrders() {
  await connectDB()
  const orders = await Order.find().sort({ createdAt: -1 }).limit(100).lean()
  const users = await User.find({ _id: { $in: orders.map((order) => order.userId) } }).select("name email").lean()

  if (orders.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No orders yet.</p>
      </div>
    )
  }

  return (
    <div className={styles.list}>
      {orders.map((order) => {
        const user = users.find((item) => String(item._id) === order.userId)

        return (
          <div key={String(order._id)} className={styles.order}>
            <div className={styles.head}>
              <div>
                <p className={styles.code}>Order #{String(order._id).slice(-8).toUpperCase()}</p>
                <p className={styles.meta}>
                  {order.createdAt.toLocaleDateString("en-US", { dateStyle: "medium" })}
                  {user && ` · ${user.name} · ${user.email}`}
                </p>
              </div>
              <OrderStatus id={String(order._id)} status={order.status} />
            </div>

            {order.address && (
              <p className={styles.customer}>
                {order.address.fullName}, {order.address.phone}
                <br />
                {order.address.line1}, {order.address.city} {order.address.postalCode}, {order.address.country}
              </p>
            )}

            <div className={styles.items}>
              {order.items.map((item) => (
                <span key={item.productId}>
                  {item.qty} × {item.title}
                </span>
              ))}
            </div>

            <p className={styles.total}>{money(order.total / 100)}</p>
          </div>
        )
      })}
    </div>
  )
}
