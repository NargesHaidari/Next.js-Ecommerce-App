import { notFound, redirect } from "next/navigation"

import { auth } from "@/auth"
import { getAdmin } from "@/lib/admin"
import AdminTabs from "@/components/AdminTabs"

export const metadata = { title: "Admin" }

const styles = {
  page: "mx-auto max-w-6xl px-5 py-12",
  title: "text-4xl font-bold tracking-tight",
}

export default async function AdminLayout({ children }) {
  if (!(await auth())) redirect("/login?next=/admin")

  // A 404 instead of "forbidden" keeps the admin area hidden from regular users
  if (!(await getAdmin())) notFound()

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Admin</h1>
      <AdminTabs />
      {children}
    </div>
  )
}
