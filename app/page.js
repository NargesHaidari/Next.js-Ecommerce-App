import Link from "next/link"

import Hero from "@/components/Hero"
import Reveal from "@/components/Reveal"
import ProductCard from "@/components/ProductCard"
import { categories, getProducts, getBestsellers } from "@/lib/products"

// Keeps the build from depending on the products API being reachable
export const dynamic = "force-dynamic"

const perks = [
  { title: "Free delivery", text: "On every order, no minimum." },
  { title: "Secure checkout", text: "Pay online in a few clicks." },
  { title: "Easy returns", text: "Changed your mind? Send it back." },
]

// const styles = {
//   section: "mx-auto max-w-6xl px-5 pt-24",
//   head: "mb-10 flex items-end justify-between gap-4",
//   title: "text-3xl font-bold tracking-tight sm:text-4xl",
//   subtitle: "mt-2 opacity-70",
//   viewAll: "shrink-0 text-sm font-semibold underline decoration-primary-dark decoration-2 underline-offset-4",
//   categoryGrid: "grid grid-cols-2 gap-4 lg:grid-cols-4",
//   categoryCard: "flex min-h-48 flex-col justify-between rounded-3xl p-6 text-dark transition-[translate] hover:-translate-y-1",
//   tones: [
//     "bg-primary-light",
//     "bg-primary",
//     "bg-white dark:bg-primary-light",
//     "bg-primary-dark",
//   ],
//   categoryName: "text-2xl font-bold",
//   categoryCount: "text-sm opacity-70",
//   arrow: "text-2xl",
//   productGrid: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
//   perkGrid: "grid gap-4 sm:grid-cols-3",
//   perk: "rounded-3xl bg-white p-6 dark:bg-white/5",
//   perkTitle: "font-semibold",
//   perkText: "mt-1 text-sm opacity-70",
// }


const styles = {
  section: "mx-auto max-w-6xl px-4 pt-16 sm:px-5 sm:pt-24",
  head: "mb-8 flex items-end justify-between gap-4 sm:mb-10",
  title: "text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl",
  subtitle: "mt-2 text-sm opacity-70 sm:text-base",
  viewAll: "shrink-0 text-sm font-semibold underline decoration-primary-dark decoration-2 underline-offset-4",

  categoryGrid: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",

  categoryCard: "group relative isolate flex min-h-52 flex-col justify-between overflow-hidden rounded-3xl bg-cover bg-center p-5 text-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:min-h-60 sm:p-6",

  tones: {
    women: "bg-[url('/images/categories/women.jpg')]",
    men: "bg-[url('/images/categories/men.jpg')]",
    jewelry: "bg-[url('/images/categories/jewelry.jpg')]",
    electronics: "bg-[url('/images/categories/electronics.jpg')]",
  },

  categoryName: "text-xl font-bold tracking-tight sm:text-2xl",
  categoryCount: "mt-2 text-sm font-medium text-white/80",
  arrow: "ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-dark transition-transform duration-300 group-hover:translate-x-1",

  productGrid: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
  perkGrid: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
  perk: "rounded-3xl bg-white p-6 dark:bg-white/5",
  perkTitle: "font-semibold",
  perkText: "mt-1 text-sm opacity-70",
};


export default async function Home() {
  const products = await getProducts()
  const bestsellers = getBestsellers(products)

  return (
    <>
      <Hero />

      {/* <section id="categories" className={styles.section}>
        <Reveal className={styles.head}>
          <div>
            <h2 className={styles.title}>Shop by category</h2>
            <p className={styles.subtitle}>Four easy places to start.</p>
          </div>
        </Reveal>

        <Reveal className={styles.categoryGrid}>
          {categories.map((category, i) => (
            <Link key={category.slug} href={`/products?category=${category.slug}`} className={`${styles.categoryCard} ${styles.tones[i]}`}>
              <span className={styles.arrow}>→</span>
              <div>
                <h3 className={styles.categoryName}>{category.label}</h3>
                <p className={styles.categoryCount}>{products.filter((p) => p.category === category.api).length} items</p>
              </div>
            </Link>
          ))}
        </Reveal>
      </section> */}


      <section id="categories" className={styles.section}>
        <Reveal className={styles.head}>
          <div>
            <h2 className={styles.title}>Shop by category</h2>
            <p className={styles.subtitle}>
              Four easy places to start.
            </p>
          </div>
        </Reveal>

        <Reveal className={styles.categoryGrid}>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className={`${styles.categoryCard} ${styles.tones[category.slug]}`}
            >
              <span className={styles.arrow}>→</span>

              <div className={styles.categoryContent}>
                <h3 className={styles.categoryName}>
                  {category.label}
                </h3>

                <p className={styles.categoryCount}>
                  {products.filter(
                    (p) => p.category === category.api
                  ).length} items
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
