import Link from "next/link"

import { connectDB } from "@/lib/mongodb"
import { findToken } from "@/lib/tokens"
import User from "@/models/User"

export const metadata = { title: "Verify email" }

const styles = {
  page: "px-5 py-16",
  card: "mx-auto w-full max-w-md rounded-3xl bg-white p-8 text-center dark:bg-white/5",
  title: "text-3xl font-bold tracking-tight",
  text: "mt-3 opacity-70",
  link: "mt-8 inline-block rounded-full bg-dark px-7 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
}

export default async function Verify({ searchParams }) {
  const { token } = await searchParams

  await connectDB()
  const row = typeof token === "string" ? await findToken(token, "verify") : null

  // The token is kept until it expires, so a mail scanner opening the link first does not break it
  if (row) await User.updateOne({ _id: row.userId }, { verified: true })

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>{row ? "Email verified" : "Link not valid"}</h1>
        <p className={styles.text}>
          {row ? "Your account is active. You can log in now." : "This link is invalid or has expired. Log in to get a new one."}
        </p>
        <Link href="/login" className={styles.link}>
          Go to login
        </Link>
      </div>
    </div>
  )
}