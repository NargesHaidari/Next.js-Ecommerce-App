import Link from "next/link"
import Image from "next/image"

import { getProducts } from "@/lib/products"
import { categoryLabel } from "@/lib/categories"
import { money } from "@/lib/money"
import DeleteProduct from "@/components/DeleteProduct"
import ImportButton from "@/components/ImportButton"

export const dynamic = "force-dynamic"

const styles = {
  head: "mb-6 flex justify-end",
  add: "rounded-full bg-dark px-5 py-2.5 text-sm font-semibold text-background transition hover:bg-primary-dark hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
  list: "flex flex-col gap-3",
  row: "flex items-center gap-4 rounded-2xl bg-white p-4 dark:bg-white/5",
  thumb: "relative size-14 shrink-0 rounded-xl bg-white",
  thumbImage: "object-contain p-1",
  info: "min-w-0 flex-1",
  title: "line-clamp-1 font-semibold",
  meta: "text-sm opacity-60",
  edit: "text-sm font-semibold underline",
}

export default async function AdminProducts() {
  const products = await getProducts()

  if (products.length === 0) return <ImportButton />

  return (
    <>
      <div className={styles.head}>
        <Link href="/admin/products/new" className={styles.add}>
          Add product
        </Link>
      </div>

      <div className={styles.list}>
        {products.map((product) => (
          <div key={product.id} className={styles.row}>
            <div className={styles.thumb}>
              <Image src={product.image} alt={product.title} fill sizes="56px" className={styles.thumbImage} />
            </div>
            <div className={styles.info}>
              <p className={styles.title}>{product.title}</p>
              <p className={styles.meta}>
                {categoryLabel(product.category)} · {money(product.price)} · {product.stock} in stock
              </p>
            </div>
            <Link href={`/admin/products/${product.id}`} className={styles.edit}>
              Edit
            </Link>
            <DeleteProduct id={product.id} />
          </div>
        ))}
      </div>
    </>
  )
}
