"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"

const styles = {
  card: "mx-auto w-full max-w-md rounded-3xl bg-white p-8 dark:bg-white/5",
  title: "text-3xl font-bold tracking-tight",
  hint: "mt-2 text-sm opacity-70",
  form: "mt-8 flex flex-col gap-4",
  label: "flex flex-col gap-1.5 text-sm font-medium",
  input: "rounded-xl border border-dark/15 bg-background px-4 py-3 text-base text-dark placeholder:text-dark/40 dark:border-background/20 dark:bg-dark dark:text-background dark:placeholder:text-background/40",
  forgot: "self-end text-sm underline opacity-70 transition hover:opacity-100",
  notice: "rounded-xl bg-primary-light p-3 text-sm text-dark",
  error: "text-sm font-medium text-primary-dark",
  resend: "text-sm font-semibold underline",
  submit: "mt-2 rounded-full bg-dark px-6 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark disabled:opacity-60 dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
  switchText: "mt-6 text-center text-sm opacity-80",
  switchBtn: "font-semibold underline",
}

export default function LoginForm({ next }) {
  const router = useRouter()
  const [signup, setSignup] = useState(false)
  const [notice, setNotice] = useState("")
  const [error, setError] = useState("")
  const [unverified, setUnverified] = useState("")
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError("")
    setNotice("")
    setUnverified("")

    const form = Object.fromEntries(new FormData(e.currentTarget))

    if (signup) {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error || "Something went wrong, try again")
        setBusy(false)
        return
      }

      setSignup(false)
      setNotice("Account created. We sent a verification link to your email. Open it, then log in.")
      setBusy(false)
      return
    }

    const result = await signIn("credentials", { email: form.email, password: form.password, redirect: false })

    if (result.code === "unverified") {
      setError("Please verify your email first. Check your inbox.")
      setUnverified(form.email)
      setBusy(false)
      return
    }

    if (result.error) {
      setError("Wrong email or password, or too many attempts. Try again in a few minutes.")
      setBusy(false)
      return
    }

    router.push(next)
    router.refresh()
  }

  async function resend() {
    await fetch("/api/resend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: unverified }),
    })

    setUnverified("")
    setError("")
    setNotice("If the account exists, we sent a new verification link.")
  }

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>{signup ? "Create account" : "Welcome back"}</h1>
      <p className={styles.hint}>{signup ? "Sign up to save your orders." : "Log in to check out and see your orders."}</p>

      <form onSubmit={submit} className={styles.form}>
        {signup && (
          <label className={styles.label}>
            Name
            <input name="name" required className={styles.input} placeholder="Your name" />
          </label>
        )}
        <label className={styles.label}>
          Email
          <input name="email" type="email" required className={styles.input} placeholder="you@example.com" />
        </label>
        <label className={styles.label}>
          Password
          <input name="password" type="password" required minLength={8} className={styles.input} placeholder="At least 8 characters" />
        </label>

        {!signup && (
          <Link href="/forgot" className={styles.forgot}>
            Forgot password?
          </Link>
        )}

        {notice && <p className={styles.notice}>{notice}</p>}
        {error && <p className={styles.error}>{error}</p>}
        {unverified && (
          <button type="button" onClick={resend} className={styles.resend}>
            Send the verification email again
          </button>
        )}

        <button disabled={busy} className={styles.submit}>
          {signup ? "Sign up" : "Log in"}
        </button>
      </form>

      <p className={styles.switchText}>
        {signup ? "Already have an account? " : "New to ShikShop? "}
        <button onClick={() => setSignup(!signup)} className={styles.switchBtn}>
          {signup ? "Log in" : "Create one"}
        </button>
      </p>
    </div>
  )
}