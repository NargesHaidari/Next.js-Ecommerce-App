"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { categories } from "@/lib/categories"

const styles = {
  form: "flex max-w-xl flex-col gap-4 rounded-3xl bg-white p-8 dark:bg-white/5",
  label: "flex flex-col gap-1.5 text-sm font-medium",
  input: "rounded-xl border border-dark/15 bg-background px-4 py-3 text-base text-dark dark:border-background/20 dark:bg-dark dark:text-background",
  row: "grid gap-4 sm:grid-cols-2",
  error: "text-sm font-medium text-primary-dark",
  submit: "mt-2 rounded-full bg-dark px-6 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark disabled:opacity-60 dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
}

export default function ProductForm({ product }) {
  const router = useRouter()
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError("")

    const form = Object.fromEntries(new FormData(e.currentTarget))

    const res = await fetch(product ? `/api/admin/products/${product.id}` : "/api/admin/products", {
      method: product ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })

    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      setError(data.error || "Something went wrong, try again")
      setBusy(false)
      return
    }

    router.push("/admin/products")
    router.refresh()
  }

  return (
    <form onSubmit={submit} className={styles.form}>
      <label className={styles.label}>
        Title
        <input name="title" required defaultValue={product?.title} className={styles.input} />
      </label>

      <label className={styles.label}>
        Description
        <textarea name="description" required rows={4} defaultValue={product?.description} className={styles.input} />
      </label>

      <div className={styles.row}>
        <label className={styles.label}>
          Price (USD)
          <input name="price" type="number" step="0.01" min="0" required defaultValue={product?.price} className={styles.input} />
        </label>

        <label className={styles.label}>
          Stock
          <input name="stock" type="number" step="1" min="0" required defaultValue={product ? product.stock : 20} className={styles.input} />
        </label>
      </div>

      <label className={styles.label}>
        Category
        <select name="category" required defaultValue={product?.category} className={styles.input}>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.label}>
        Image URL
        <input name="image" type="url" required defaultValue={product?.image} className={styles.input} />
      </label>

      {error && <p className={styles.error}>{error}</p>}

      <button type="submit" disabled={busy} className={styles.submit}>
        {busy ? "Saving..." : product ? "Save changes" : "Add product"}
      </button>
    </form>
  )
}
