import { redirect } from "next/navigation"

import { auth } from "@/auth"
import LoginForm from "@/components/LoginForm"

export const metadata = { title: "Login" }

const styles = {
  page: "px-5 py-16",
}

export default async function Login({ searchParams }) {
  const { next } = await searchParams

  // Only local paths are allowed so the login link cannot send people to another site
  const target = next && next.startsWith("/") && !next.startsWith("//") ? next : "/"

  const session = await auth()
  if (session) redirect(target)

  return (
    <div className={styles.page}>
      <LoginForm next={target} />
    </div>
  )
}
