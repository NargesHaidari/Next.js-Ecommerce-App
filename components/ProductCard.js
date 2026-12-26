import Link from "next/link"
import Image from "next/image"

import AddToCart from "@/components/AddToCart"
import { categoryLabel } from "@/lib/categories"
import { money } from "@/lib/money"

const styles = {
  card: "flex flex-col overflow-hidden rounded-3xl bg-white transition-[translate,box-shadow] hover:-translate-y-1 hover:shadow-xl hover:shadow-dark/10 dark:bg-white/5 dark:hover:shadow-black/20",
  imageBox: "relative block aspect-square bg-white",
  image: "object-contain p-8",
  body: "flex flex-1 flex-col gap-2 p-5",
  category: "text-xs font-medium uppercase tracking-wide opacity-60",
  title: "line-clamp-2 font-semibold leading-snug transition hover:text-primary-dark",
  rating: "text-sm opacity-70",
  bottom: "mt-auto flex flex-wrap items-center justify-between gap-2 pt-3",
  price: "text-lg font-bold",
  soldOut: "text-sm font-semibold opacity-60",
}

export default function ProductCard({ product }) {
  return (
    <article className={styles.card}>
      <Link href={`/products/${product.id}`} className={styles.imageBox}>
        <Image src={product.image} alt={product.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className={styles.image} />
      </Link>

      <div className={styles.body}>
        <span className={styles.category}>{categoryLabel(product.category)}</span>
        <Link href={`/products/${product.id}`} className={styles.title}>
          {product.title}
        </Link>
        <span className={styles.rating}>
          ★ {product.rating.rate} ({product.rating.count})
        </span>

        <div className={styles.bottom}>
          <span className={styles.price}>{money(product.price)}</span>
          {product.stock > 0 ? <AddToCart product={product} variant="card" /> : <span className={styles.soldOut}>Sold out</span>}
        </div>
      </div>
    </article>
  )
}
