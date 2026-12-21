import Link from "next/link"

import Reveal from "@/components/Reveal"
import ProductCard from "@/components/ProductCard"
import { categories, getProducts } from "@/lib/products"

export const metadata = { title: "All products" }

const styles = {
  page: "mx-auto max-w-6xl px-5 py-12",
  title: "text-4xl font-bold tracking-tight",
  tabs: "mt-6 flex flex-wrap gap-2",
  tab: "rounded-full border border-dark/20 px-4 py-2 text-sm font-medium transition hover:bg-primary-light hover:text-dark dark:border-background/30 dark:hover:bg-primary",
  tabActive: "rounded-full bg-dark px-4 py-2 text-sm font-medium text-background dark:bg-primary dark:text-dark",
  grid: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
}

export default async function Products({ searchParams }) {
  const { category } = await searchParams
  const active = categories.find((item) => item.slug === category)

  const products = await getProducts()
  const shown = active ? products.filter((product) => product.category === active.api) : products

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{active ? active.label : "All products"}</h1>

      <div className={styles.tabs}>
        <Link href="/products" className={active ? styles.tab : styles.tabActive}>
          All
        </Link>
        {categories.map((item) => (
          <Link key={item.slug} href={`/products?category=${item.slug}`} className={item === active ? styles.tabActive : styles.tab}>
            {item.label}
          </Link>
        ))}
      </div>

      <Reveal key={category} className={styles.grid}>
        {shown.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Reveal>
    </div>
  )
}
