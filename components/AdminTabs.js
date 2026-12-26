"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const tabs = [
  { href: "/admin", label: "Orders" },
  { href: "/admin/products", label: "Products" },
]

const styles = {
  tabs: "mt-6 mb-10 flex gap-2",
  tab: "rounded-full border border-dark/20 px-4 py-2 text-sm font-medium transition hover:bg-primary-light hover:text-dark dark:border-background/30 dark:hover:bg-primary",
  tabActive: "rounded-full bg-dark px-4 py-2 text-sm font-medium text-background dark:bg-primary dark:text-dark",
}

export default function AdminTabs() {
  const pathname = usePathname()

  return (
    <nav className={styles.tabs}>
      {tabs.map((tab) => {
        const active = tab.href === "/admin" ? pathname === "/admin" : pathname.startsWith(tab.href)

        return (
          <Link key={tab.href} href={tab.href} className={active ? styles.tabActive : styles.tab}>
            {tab.label}
          </Link>
        )
      })}
    </nav>
  )
}
