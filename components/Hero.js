"use client"

import { useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

const motion = "(prefers-reduced-motion: no-preference)"

const styles = {
  hero: "relative flex min-h-svh items-center overflow-hidden rounded-b-[3rem] bg-primary px-5 pb-16 pt-32 dark:bg-primary/15",
  shapeBig: "absolute -right-24 top-1/4 size-96 rounded-full bg-primary-light/70 dark:bg-primary-dark/20",
  shapeSmall: "absolute bottom-[12%] left-[8%] size-40 rounded-full bg-primary-dark/40 dark:bg-primary/20",
  shapeRing: "absolute bottom-[14%] right-[22%] size-24 rounded-full border-4 border-dark/20 dark:border-background/20",
  content: "relative mx-auto w-full max-w-5xl",
  tag: "inline-block rounded-full bg-white/70 px-4 py-1.5 text-sm font-medium dark:bg-white/10",
  title: "mt-6 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl",
  text: "mt-6 max-w-xl text-lg opacity-80",
  buttons: "mt-10 flex flex-wrap gap-3",
  primaryBtn: "rounded-full bg-dark px-7 py-3.5 font-semibold text-background transition hover:bg-white hover:text-dark dark:bg-primary dark:text-dark dark:hover:bg-primary-light",
  ghostBtn: "rounded-full border border-dark/30 px-7 py-3.5 font-semibold transition hover:bg-white/60 dark:border-background/30 dark:hover:bg-white/10",
}

export default function Hero() {
  const box = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(motion, () => {
        gsap.from("[data-intro]", { y: 30, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 })
        gsap.from("[data-float]", { scale: 0.6, opacity: 0, duration: 1.2, ease: "power3.out", stagger: 0.15 })
        gsap.to("[data-float]", {
          y: "random(-28, 28)",
          x: "random(-18, 18)",
          duration: "random(3, 5)",
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        })
      })

      return () => mm.revert()
    },
    { scope: box }
  )

  return (
    <section ref={box} className={styles.hero}>
      <div data-float className={styles.shapeBig} />
      <div data-float className={styles.shapeSmall} />
      <div data-float className={styles.shapeRing} />

      <div className={styles.content}>
        <span data-intro className={styles.tag}>
          New season picks are in
        </span>
        <h1 data-intro className={styles.title}>
          Everyday things, made to feel like home.
        </h1>
        <p data-intro className={styles.text}>
          Clothing, jewelry and electronics worth keeping. Simple to browse, easy to pay for and delivered to your door.
        </p>
        <div data-intro className={styles.buttons}>
          <Link href="/products" className={styles.primaryBtn}>
            Shop all products
          </Link>
          <a href="#categories" className={styles.ghostBtn}>
            Browse categories
          </a>
        </div>
      </div>
    </section>
  )
}
