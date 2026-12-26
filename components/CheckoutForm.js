"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"

import { useCart } from "@/components/Providers"
import { money } from "@/lib/money"

const fields = [
  { name: "fullName", label: "Full name", autoComplete: "name" },
  { name: "phone", label: "Phone", autoComplete: "tel" },
  { name: "line1", label: "Street address", autoComplete: "street-address" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "postalCode", label: "Postal code", autoComplete: "postal-code" },
  { name: "country", label: "Country", autoComplete: "country-name" },
]

const styles = {
  empty: "rounded-3xl bg-white p-12 text-center dark:bg-white/5",
  shopLink: "mt-6 inline-block rounded-full bg-dark px-7 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
  layout: "grid gap-8 lg:grid-cols-3",
  form: "flex flex-col gap-4 rounded-3xl bg-white p-8 lg:col-span-2 dark:bg-white/5",
  formTitle: "text-xl font-bold",
  label: "flex flex-col gap-1.5 text-sm font-medium",
  input: "rounded-xl border border-dark/15 bg-background px-4 py-3 text-base text-dark dark:border-background/20 dark:bg-dark dark:text-background",
  summary: "h-fit rounded-3xl bg-primary-light p-6 text-dark lg:sticky lg:top-24 dark:bg-primary",
  summaryTitle: "text-xl font-bold",
  line: "mt-4 flex items-center gap-3",
  thumb: "relative size-10 shrink-0 rounded-lg bg-white",
  thumbImage: "object-contain p-1",
  lineTitle: "line-clamp-1 flex-1 text-sm",
  linePrice: "text-sm font-semibold",
  total: "mt-6 flex justify-between border-t border-dark/20 pt-4 text-lg font-bold",
  error: "text-sm font-medium text-primary-dark",
  submit: "mt-6 w-full rounded-full bg-dark px-6 py-3.5 font-semibold text-background transition hover:bg-white hover:text-dark disabled:opacity-60",
}

export default function CheckoutForm({ name }) {
  const { items, total } = useCart()
  const router = useRouter()
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError("")

    const address = Object.fromEntries(new FormData(e.currentTarget))

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: items.map((item) => ({ id: item.id, qty: item.qty })), address }),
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
        <p>Your cart is empty.</p>
        <Link href="/products" className={styles.shopLink}>
          Start shopping
        </Link>
      </div>
    )
  }

  return (
    <div className={styles.layout}>
      <form id="address" onSubmit={submit} className={styles.form}>
        <h2 className={styles.formTitle}>Shipping address</h2>

        {fields.map((field) => (
          <label key={field.name} className={styles.label}>
            {field.label}
            <input
              name={field.name}
              required
              autoComplete={field.autoComplete}
              defaultValue={field.name === "fullName" ? name : ""}
              className={styles.input}
            />
          </label>
        ))}

        {error && <p className={styles.error}>{error}</p>}
      </form>

      <aside className={styles.summary}>
        <h2 className={styles.summaryTitle}>Your order</h2>

        {items.map((item) => (
          <div key={item.id} className={styles.line}>
            <div className={styles.thumb}>
              <Image src={item.image} alt={item.title} fill sizes="40px" className={styles.thumbImage} />
            </div>
            <span className={styles.lineTitle}>
              {item.title} ×{item.qty}
            </span>
            <span className={styles.linePrice}>{money(item.price * item.qty)}</span>
          </div>
        ))}

        <div className={styles.total}>
          <span>Total</span>
          <span>{money(total)}</span>
        </div>

        <button form="address" type="submit" disabled={busy} className={styles.submit}>
          {busy ? "Saving..." : "Continue to payment"}
        </button>
      </aside>
    </div>
  )
}
