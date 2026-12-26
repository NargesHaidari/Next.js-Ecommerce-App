"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { SessionProvider } from "next-auth/react"

const CartContext = createContext(null)

export function useCart() {
  return useContext(CartContext)
}

export default function Providers({ children }) {
  const [items, setItems] = useState([])
  const [loaded, setLoaded] = useState(false)

  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  function add(product) {
    setItems((list) => {
      const found = list.find((item) => item.id === product.id)
      if (!found) return [...list, { ...product, qty: 1 }]
      return list.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item))
    })
  }

  function setQty(id, qty) {
    setItems((list) => list.map((item) => (item.id === id ? { ...item, qty } : item)))
  }

  function remove(id) {
    setItems((list) => list.filter((item) => item.id !== id))
  }

  function clear() {
    setItems([])
  }

  useEffect(() => {
    const saved = localStorage.getItem("cart")
    // Carts saved before products moved to the database hold numeric ids that no longer exist
    if (saved) setItems(JSON.parse(saved).filter((item) => typeof item.id === "string"))
    setLoaded(true)
  }, [])

  useEffect(() => {
    // Saving before the first load would overwrite the stored cart with an empty list
    if (loaded) localStorage.setItem("cart", JSON.stringify(items))
  }, [items, loaded])

  return (
    <SessionProvider>
      <CartContext.Provider value={{ items, count, total, add, setQty, remove, clear }}>
        {children}
      </CartContext.Provider>
    </SessionProvider>
  )
}
