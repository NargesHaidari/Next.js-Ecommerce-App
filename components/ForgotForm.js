"use client"

import { useState } from "react"

const styles = {
  card: "mx-auto w-full max-w-md rounded-3xl bg-white p-8 dark:bg-white/5",
  title: "text-3xl font-bold tracking-tight",
  hint: "mt-2 text-sm opacity-70",
  form: "mt-8 flex flex-col gap-4",
  label: "flex flex-col gap-1.5 text-sm font-medium",
  input: "rounded-xl border border-dark/15 bg-background px-4 py-3 text-base text-dark placeholder:text-dark/40 dark:border-background/20 dark:bg-dark dark:text-background dark:placeholder:text-background/40",
  error: "text-sm font-medium text-primary-dark",
  submit: "mt-2 rounded-full bg-dark px-6 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark disabled:opacity-60 dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
}

export default function ForgotForm() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError("")

    const res = await fetch("/api/forgot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    })

    if (res.ok) {
      setSent(true)
    } else {
      const data = await res.json().catch(() => ({}))
      setError(data.error || "Something went wrong, try again")
    }

    setBusy(false)
  }

  if (sent) {
    return (
      <div className={styles.card}>
        <h1 className={styles.title}>Check your email</h1>
        <p className={styles.hint}>If an account exists for that email, we sent a link to reset the password.</p>
      </div>
    )
  }

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Forgot password</h1>
      <p className={styles.hint}>Enter your email and we will send you a reset link.</p>

      <form onSubmit={submit} className={styles.form}>
        <label className={styles.label}>
          Email
          <input name="email" type="email" required className={styles.input} placeholder="you@example.com" />
        </label>

        {error && <p className={styles.error}>{error}</p>}

        <button disabled={busy} className={styles.submit}>
          Send link
        </button>
      </form>
    </div>
  )
}