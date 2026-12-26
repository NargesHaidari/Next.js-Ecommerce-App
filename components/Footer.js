import Link from "next/link"

const styles = {
  footer: "mt-24 border-t border-dark/10 py-12 dark:border-background/10",
  inner: "mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:flex-row sm:justify-between",
  logo: "flex items-center gap-2 text-xl font-bold tracking-tight",
  logoMark: "size-6 rounded-full bg-primary-dark",
  about: "mt-3 max-w-xs text-sm opacity-70",
  links: "flex flex-col gap-2 text-sm",
  link: "opacity-70 transition hover:opacity-100",
  copy: "mx-auto mt-10 max-w-6xl px-5 text-xs opacity-60",
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.logo}>
            <span className={styles.logoMark} />
            ShikShop
          </p>
          <p className={styles.about}>Simple, warm everyday finds, picked with care and delivered to your door.</p>
        </div>

        <nav className={styles.links}>
          <Link href="/" className={styles.link}>
            Home
          </Link>
          <Link href="/products" className={styles.link}>
            All products
          </Link>
          <Link href="/cart" className={styles.link}>
            Cart
          </Link>
          <Link href="/orders" className={styles.link}>
            My orders
          </Link>
          <Link href="/terms" className={styles.link}>
            Terms of service
          </Link>
          <Link href="/privacy" className={styles.link}>
            Privacy policy
          </Link>
          <Link href="/returns" className={styles.link}>
            Returns and refunds
          </Link>
        </nav>
      </div>

      <p className={styles.copy}>
        © {new Date().getFullYear()} ShikShop. ShikShop is a demo project: no real orders are placed and no payments are taken.
      </p>
    </footer>
  )
}
