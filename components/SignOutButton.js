"use client"

import { signOut } from "next-auth/react"

const styles = {
  button: "rounded-full border border-dark/20 px-5 py-2.5 text-sm font-medium transition hover:bg-primary-light hover:text-dark dark:border-background/30 dark:hover:bg-primary",
}

export default function SignOutButton() {
  return (
    <button onClick={() => signOut({ callbackUrl: "/" })} className={styles.button}>
      Sign out
    </button>
  )
}
