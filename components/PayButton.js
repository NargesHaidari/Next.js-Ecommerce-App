"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { useCart } from "@/components/Providers"

const styles = {
  button: "mt-6 w-full rounded-full bg-dark px-6 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark disabled:opacity-60 dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
  error: "mt-4 text-sm font-medium",
}

export default function PayButton({ id }) {
  const { clear } = useCart()
  const router = useRouter()
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function pay() {
    setBusy(true)
    setError("")

    const res = await fetch(`/api/pay/${id}`, { method: "POST" })

    if (!res.ok) {
      setError("Payment failed, please try again")
      setBusy(false)
      return
    }

    clear()
    router.refresh()
  }

  return (
    <>
      {error && <p className={styles.error}>{error}</p>}
      <button onClick={pay} disabled={busy} className={styles.button}>
        {busy ? "Processing..." : "Pay now"}
      </button>
    </>
  )
}
