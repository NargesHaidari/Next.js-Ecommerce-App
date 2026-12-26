import { notFound } from "next/navigation"

import { getProduct } from "@/lib/products"
import ProductForm from "@/components/ProductForm"

export const metadata = { title: "Edit product" }

export default async function EditProduct({ params }) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) notFound()

  return <ProductForm product={product} />
}
