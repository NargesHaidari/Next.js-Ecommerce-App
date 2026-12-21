"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"

import { useCart } from "@/components/Providers"
import { money } from "@/lib/money"

const styles = {
  empty: "rounded-3xl bg-white p-12 text-center dark:bg-white/5",
  emptyText: "text-lg opacity-70",
  shopLink: "mt-6 inline-block rounded-full bg-dark px-7 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
  layout: "grid gap-8 lg:grid-cols-3",
  list: "flex flex-col gap-4 lg:col-span-2",
  row: "flex gap-4 rounded-3xl bg-white p-4 dark:bg-white/5",
  thumb: "relative size-24 shrink-0 rounded-2xl bg-white",
  thumbImage: "object-contain p-2",
  info: "flex flex-1 flex-col justify-between gap-2",
  title: "line-clamp-2 font-semibold leading-snug",
  controls: "flex items-center justify-between",
  stepper: "flex items-center gap-3 rounded-full border border-dark/15 px-2 py-1 dark:border-background/20",
  step: "flex size-7 items-center justify-center rounded-full transition hover:bg-primary-light hover:text-dark disabled:opacity-30 disabled:hover:bg-transparent",
  remove: "self-start text-sm underline opacity-60 transition hover:opacity-100",
  linePrice: "font-bold",
  summary: "h-fit rounded-3xl bg-primary-light p-6 text-dark lg:sticky lg:top-24 dark:bg-primary",
  summaryTitle: "text-xl font-bold",
  summaryRow: "mt-4 flex justify-between text-sm",
  summaryTotal: "mt-4 flex justify-between border-t border-dark/20 pt-4 text-lg font-bold",
  error: "mt-4 text-sm font-medium",
  checkout: "mt-6 w-full rounded-full bg-dark px-6 py-3.5 font-semibold text-background transition hover:bg-white hover:text-dark disabled:opacity-60",
}

export default function CartView() {
  const { items, total, setQty, remove } = useCart()
  const { status } = useSession()
  const router = useRouter()
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function checkout() {
    if (status !== "authenticated") {
      router.push("/login?next=/cart")
      return
    }

    setBusy(true)
    setError("")

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: items.map((item) => ({ id: item.id, qty: item.qty })) }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error)
        setBusy(false)
        return
      }

      router.push(`/pay/${data.id}`)
    } catch {
      // A dropped connection would otherwise leave the button disabled forever
      setError("Could not reach the server, try again")
      setBusy(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>Your cart is empty.</p>
        <Link href="/products" className={styles.shopLink}>
          Start shopping
        </Link>
      </div>
    )
  }

  return (
    <div className={styles.layout}>
      <div className={styles.list}>
        {items.map((item) => (
          <div key={item.id} className={styles.row}>
            <Link href={`/products/${item.id}`} className={styles.thumb}>
              <Image src={item.image} alt={item.title} fill sizes="96px" className={styles.thumbImage} />
            </Link>

            <div className={styles.info}>
              <Link href={`/products/${item.id}`} className={styles.title}>
                {item.title}
              </Link>

              <div className={styles.controls}>
                <div className={styles.stepper}>
                  <button onClick={() => setQty(item.id, item.qty - 1)} disabled={item.qty <= 1} className={styles.step} aria-label="Decrease">
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button onClick={() => setQty(item.id, item.qty + 1)} disabled={item.qty >= 20} className={styles.step} aria-label="Increase">
                    +
                  </button>
                </div>
                <span className={styles.linePrice}>{money(item.price * item.qty)}</span>
              </div>

              <button onClick={() => remove(item.id)} className={styles.remove}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <aside className={styles.summary}>
        <h2 className={styles.summaryTitle}>Summary</h2>
        <div className={styles.summaryRow}>
          <span>Subtotal</span>
          <span>{money(total)}</span>
        </div>
        <div className={styles.summaryRow}>
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className={styles.summaryTotal}>
          <span>Total</span>
          <span>{money(total)}</span>
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button onClick={checkout} disabled={busy} className={styles.checkout}>
          {status === "authenticated" ? "Checkout" : "Login to checkout"}
        </button>
      </aside>
    </div>
  )
}
