import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"

import AddToCart from "@/components/AddToCart"
import { getProduct } from "@/lib/products"
import { categoryLabel } from "@/lib/categories"
import { money } from "@/lib/money"

const styles = {
  page: "mx-auto max-w-6xl px-5 py-12",
  back: "text-sm font-medium opacity-70 transition hover:opacity-100",
  layout: "mt-8 grid gap-10 md:grid-cols-2",
  imageBox: "relative aspect-square rounded-3xl bg-white",
  image: "object-contain p-12",
  category: "text-sm font-medium uppercase tracking-wide opacity-60",
  title: "mt-3 text-3xl font-bold leading-tight tracking-tight",
  rating: "mt-3 opacity-70",
  price: "mt-6 text-4xl font-bold",
  text: "mt-6 leading-relaxed opacity-80",
  stock: "mt-4 text-sm font-medium",
  buy: "mt-8",
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const product = await getProduct(id)
  return { title: product ? product.title : "Product" }
}

export default async function Product({ params }) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) notFound()

  return (
    <div className={styles.page}>
      <Link href="/products" className={styles.back}>
        ← All products
      </Link>

      <div className={styles.layout}>
        <div className={styles.imageBox}>
          <Image src={product.image} alt={product.title} fill priority sizes="(min-width: 768px) 50vw, 100vw" className={styles.image} />
        </div>

        <div>
          <p className={styles.category}>{categoryLabel(product.category)}</p>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.rating}>
            ★ {product.rating.rate} ({product.rating.count} reviews)
          </p>
          <p className={styles.price}>{money(product.price)}</p>
          <p className={styles.text}>{product.description}</p>
          {product.stock < 1 && <p className={styles.stock}>Sold out</p>}
          {product.stock > 0 && product.stock <= 5 && <p className={styles.stock}>Only {product.stock} left</p>}
          {product.stock > 0 && (
            <div className={styles.buy}>
              <AddToCart product={product} variant="page" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
