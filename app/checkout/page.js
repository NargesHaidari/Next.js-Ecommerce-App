import { redirect } from "next/navigation"

import { auth } from "@/auth"
import CheckoutForm from "@/components/CheckoutForm"

export const metadata = { title: "Checkout" }

const styles = {
  page: "mx-auto max-w-6xl px-5 py-12",
  title: "mb-8 text-4xl font-bold tracking-tight",
}

export default async function Checkout() {
  const session = await auth()
  if (!session) redirect("/login?next=/checkout")

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Checkout</h1>
      <CheckoutForm name={session.user.name} />
    </div>
  )
}
