"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { statusLabels } from "@/lib/status"

const styles = {
  wrap: "flex flex-col items-end gap-1",
  select: "rounded-xl border border-dark/15 bg-background px-3 py-2 text-sm text-dark disabled:opacity-60 dark:border-background/20 dark:bg-dark dark:text-background",
  error: "text-xs font-medium text-primary-dark",
}

export default function OrderStatus({ id, status }) {
  const router = useRouter()
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function change(e) {
    setBusy(true)
    setError("")

    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: e.target.value }),
    })

    if (!res.ok) setError("Could not update")

    setBusy(false)
    router.refresh()
  }

  if (status === "PENDING") return <span className={styles.error}>{statusLabels.PENDING}</span>

  return (
    <div className={styles.wrap}>
      <select value={status} onChange={change} disabled={busy} className={styles.select}>
        {["PAID", "SHIPPED", "DELIVERED"].map((value) => (
          <option key={value} value={value}>
            {statusLabels[value]}
          </option>
        ))}
      </select>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  )
}
