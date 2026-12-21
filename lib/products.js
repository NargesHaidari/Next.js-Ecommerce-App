const api = "https://fakestoreapi.com"

export const categories = [
  { slug: "men", api: "men's clothing", label: "Men" },
  { slug: "women", api: "women's clothing", label: "Women" },
  { slug: "jewelry", api: "jewelery", label: "Jewelry" },
  { slug: "electronics", api: "electronics", label: "Electronics" },
]

async function get(path) {
  const res = await fetch(api + path, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error("Products API failed")

  // The API answers 200 with an empty body for ids that do not exist
  const text = await res.text()
  return text ? JSON.parse(text) : null
}

export function getProducts() {
  return get("/products")
}

export async function getProduct(id) {
  // The id ends up in the request path, so anything but digits is rejected
  if (!/^\d+$/.test(String(id))) return null
  return get("/products/" + id)
}

export function getBestsellers(products) {
  return [...products].sort((a, b) => b.rating.count - a.rating.count).slice(0, 4)
}
