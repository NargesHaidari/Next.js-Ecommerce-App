"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

const styles = {
  box: "rounded-3xl bg-primary-light p-8 text-center text-dark",
  text: "text-lg",
  button: "mt-6 rounded-full bg-dark px-7 py-3.5 font-semibold text-background transition hover:bg-white hover:text-dark disabled:opacity-60",
  error: "mt-4 text-sm font-medium",
}

export default function ImportButton() {
  const router = useRouter()
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setError("")

    const res = await fetch("/api/admin/import", { method: "POST" })

    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      setError(data.error || "Import failed")
      setBusy(false)
      return
    }

    router.refresh()
  }

  return (
    <div className={styles.box}>
      <p className={styles.text}>The store has no products yet.</p>
      <button onClick={run} disabled={busy} className={styles.button}>
        {busy ? "Importing..." : "Import sample products"}
      </button>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  )
}
