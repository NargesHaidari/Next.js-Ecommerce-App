"use client"

import { useState } from "react"
import Link from "next/link"

const styles = {
  card: "mx-auto w-full max-w-md rounded-3xl bg-white p-8 dark:bg-white/5",
  title: "text-3xl font-bold tracking-tight",
  hint: "mt-2 text-sm opacity-70",
  form: "mt-8 flex flex-col gap-4",
  label: "flex flex-col gap-1.5 text-sm font-medium",
  input: "rounded-xl border border-dark/15 bg-background px-4 py-3 text-base text-dark placeholder:text-dark/40 dark:border-background/20 dark:bg-dark dark:text-background dark:placeholder:text-background/40",
  error: "text-sm font-medium text-primary-dark",
  submit: "mt-2 rounded-full bg-dark px-6 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark disabled:opacity-60 dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
  link: "mt-8 inline-block rounded-full bg-dark px-7 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
}

export default function ResetForm({ token }) {
  const [done, setDone] = useState(false)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError("")

    const res = await fetch("/api/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password: new FormData(e.currentTarget).get("password") }),
    })

    if (res.ok) {
      setDone(true)
    } else {
      const data = await res.json().catch(() => ({}))
      setError(data.error || "Something went wrong, try again")
    }

    setBusy(false)
  }

  if (done) {
    return (
      <div className={styles.card}>
        <h1 className={styles.title}>Password updated</h1>
        <p className={styles.hint}>You can log in with your new password now.</p>
        <Link href="/login" className={styles.link}>
          Go to login
        </Link>
      </div>
    )
  }

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Choose a new password</h1>

      <form onSubmit={submit} className={styles.form}>
        <label className={styles.label}>
          New password
          <input name="password" type="password" required minLength={8} className={styles.input} placeholder="At least 8 characters" />
        </label>

        {error && <p className={styles.error}>{error}</p>}

        <button disabled={busy} className={styles.submit}>
          Update password
        </button>
      </form>
    </div>
  )
}