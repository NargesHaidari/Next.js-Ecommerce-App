"use client"

import { useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession } from "next-auth/react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

import { useCart } from "@/components/Providers"

const styles = {
  barHome: "fixed inset-x-4 top-4 z-40 mx-auto max-w-5xl rounded-3xl bg-white/80 py-3 shadow-sm shadow-dark/5 backdrop-blur-md dark:bg-dark/80",
  barPage: "sticky top-0 z-40 border-b border-dark/10 bg-background/80 py-3 backdrop-blur-md dark:border-background/10 dark:bg-dark/80",
  inner: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5",
  logo: "flex items-center gap-2 text-xl font-bold tracking-tight",
  logoMark: "size-6 rounded-full bg-primary-dark",
  links: "order-last flex basis-full justify-center gap-6 text-sm font-medium sm:order-none sm:basis-auto",
  link: "opacity-70 transition hover:opacity-100",
  linkActive: "border-b-2 border-primary-dark pb-0.5",
  actions: "flex items-center gap-2",
  login: "flex items-center gap-2 rounded-full border border-dark/20 px-3 py-2 text-sm font-medium transition hover:bg-primary-light hover:text-dark dark:border-background/30 dark:hover:bg-primary",
  loginText: "hidden sm:inline",
  cart: "relative flex size-10 items-center justify-center rounded-full bg-dark text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
  badge: "absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary-dark text-xs font-bold text-dark",
}

export default function Navbar() {
  const path = usePathname()
  const { status } = useSession()
  const { count } = useCart()
  const badge = useRef(null)

  const home = path === "/"
  const loggedIn = status === "authenticated"

  useGSAP(
    () => {
      if (count > 0) gsap.fromTo(badge.current, { scale: 1.6 }, { scale: 1, duration: 0.4, ease: "back.out(3)" })
    },
    { dependencies: [count] }
  )

  return (
    <header className={home ? styles.barHome : styles.barPage}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark} />
          ShikShop
        </Link>

        <nav className={styles.links}>
          <Link href="/" className={home ? styles.linkActive : styles.link}>
            Home
          </Link>
          <Link href="/products" className={path.startsWith("/products") ? styles.linkActive : styles.link}>
            All products
          </Link>
        </nav>

        <div className={styles.actions}>
          <Link href={loggedIn ? "/orders" : "/login"} className={styles.login}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
            </svg>
            <span className={styles.loginText}>{loggedIn ? "My orders" : "Login"}</span>
          </Link>

          <Link href="/cart" className={styles.cart} aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 8H6" />
              <circle cx="9" cy="20" r="1.2" />
              <circle cx="17" cy="20" r="1.2" />
            </svg>
            {count > 0 && (
              <span ref={badge} className={styles.badge}>
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
