"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

const styles = {
  button: "text-sm font-semibold text-primary-dark underline disabled:opacity-60",
}

export default function DeleteProduct({ id }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  async function remove() {
    if (!window.confirm("Delete this product?")) return

    setBusy(true)
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" })
    router.refresh()
  }

  return (
    <button onClick={remove} disabled={busy} className={styles.button}>
      Delete
    </button>
  )
}
