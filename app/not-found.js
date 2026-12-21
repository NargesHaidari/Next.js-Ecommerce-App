import Link from "next/link"

const styles = {
  page: "mx-auto max-w-xl px-5 py-24 text-center",
  title: "text-5xl font-bold tracking-tight",
  text: "mt-4 opacity-70",
  link: "mt-8 inline-block rounded-full bg-dark px-7 py-3.5 font-semibold text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
}

export default function NotFound() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>The page you are looking for does not exist.</p>
      <Link href="/products" className={styles.link}>
        Back to products
      </Link>
    </div>
  )
}
