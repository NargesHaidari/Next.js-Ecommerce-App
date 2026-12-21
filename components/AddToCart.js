"use client"

import { useState } from "react"

import { useCart } from "@/components/Providers"

const styles = {
  card: "rounded-full bg-dark px-4 py-2 text-sm font-semibold text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
  page: "w-full rounded-full bg-dark px-8 py-4 font-semibold text-background transition hover:bg-primary-dark hover:text-dark sm:w-auto dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
}

export default function AddToCart({ product, variant }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    add({ id: product.id, title: product.title, price: product.price, image: product.image })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <button onClick={handleAdd} className={styles[variant]}>
      {added ? "Added" : "Add to cart"}
    </button>
  )
}
