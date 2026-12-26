import Link from "next/link"

import Hero from "@/components/Hero"
import Reveal from "@/components/Reveal"
import ProductCard from "@/components/ProductCard"
import { categories } from "@/lib/categories"
import { getProducts, getBestsellers } from "@/lib/products"
import Image from "next/image"

// Products come from the database, so the page must render on every request
export const dynamic = "force-dynamic"

const perks = [
  { title: "Free delivery", text: "On every order, no minimum." },
  { title: "Secure checkout", text: "Pay online in a few clicks." },
  { title: "Easy returns", text: "Changed your mind? Send it back." },
]

const styles = {
  section: "mx-auto max-w-6xl px-5 pt-24",
  head: "mb-10 flex items-end justify-between gap-4",
  title: "text-3xl font-bold tracking-tight sm:text-4xl",
  subtitle: "mt-2 opacity-70",
  viewAll: "shrink-0 text-sm font-semibold underline decoration-primary-dark decoration-2 underline-offset-4",
  categoryGrid: "grid grid-cols-2 gap-4 lg:grid-cols-4",
  categoryCard: "flex min-h-48 flex-col justify-between rounded-3xl p-6 text-dark transition-[translate] hover:-translate-y-1",
  tones: [
    "bg-primary-light",
    "bg-primary",
    "bg-white dark:bg-primary-light",
    "bg-primary-dark",
  ],
  categoryName: "text-2xl text-white font-bold",
  categoryCount: "text-sm text-white",
  arrow: "text-2xl text-white",
  productGrid: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
  perkGrid: "grid gap-4 sm:grid-cols-3",
  perk: "rounded-3xl bg-white p-6 dark:bg-white/5",
  perkTitle: "font-semibold",
  perkText: "mt-1 text-sm opacity-70",
}

export default async function Home() {
  const products = await getProducts()
  const bestsellers = await getBestsellers()

  return (
    <>
      <Hero />

      <section id="categories" className={styles.section}>
        <Reveal className={styles.head}>
          <div>
            <h2 className={styles.title}>Shop by category</h2>
            <p className={styles.subtitle}>Four easy places to start.</p>
          </div>
        </Reveal>

        <Reveal className={styles.categoryGrid}>
          {categories.map((category, i) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className={`${styles.categoryCard} ${styles.tones[i]}`}
              style={{
                backgroundImage: `url('/images/categories/${category.slug}.jpg')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <span className={styles.arrow}>→</span>
              <div>
                <h3 className={styles.categoryName}>{category.label}</h3>
                <p className={styles.categoryCount}>
                  {products.filter((p) => p.category === category.slug).length} items
                </p>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      <section className={styles.section}>
        <Reveal className={styles.head}>
          <div>
            <h2 className={styles.title}>Best sellers</h2>
            <p className={styles.subtitle}>What everyone keeps adding to their cart.</p>
          </div>
          <Link href="/products" className={styles.viewAll}>
            View all
          </Link>
        </Reveal>

        <Reveal className={styles.productGrid}>
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Reveal>
      </section>

      <section className={styles.section}>
        <Reveal className={styles.perkGrid}>
          {perks.map((perk) => (
            <div key={perk.title} className={styles.perk}>
              <h3 className={styles.perkTitle}>{perk.title}</h3>
              <p className={styles.perkText}>{perk.text}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  )
}
