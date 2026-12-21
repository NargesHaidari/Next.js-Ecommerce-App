"use client"

import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger)

const motion = "(prefers-reduced-motion: no-preference)"

export default function Reveal({ children, className }) {
  const box = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(motion, () => {
        // Explicit start and end values: gsap.from would read the end opacity while a CSS transition is still running
        gsap.fromTo(
          box.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: box.current, start: "top 85%", once: true },
          }
        )
      })

      return () => mm.revert()
    },
    { scope: box }
  )

  return (
    <div ref={box} className={className}>
      {children}
    </div>
  )
}
