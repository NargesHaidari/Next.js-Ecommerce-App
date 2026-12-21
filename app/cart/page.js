import CartView from "@/components/CartView"

export const metadata = { title: "Cart" }

const styles = {
  page: "mx-auto max-w-6xl px-5 py-12",
  title: "mb-8 text-4xl font-bold tracking-tight",
}

export default function Cart() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Your cart</h1>
      <CartView />
    </div>
  )
}
