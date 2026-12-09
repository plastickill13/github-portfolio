import { useRef, type ReactNode } from "react"
import { useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import * as m from "motion/react-m"

// Every effect here renders plain, static markup when the visitor prefers reduced motion.

const tags = { div: m.div, li: m.li }

/** Fades and slides its children in the first time they enter the viewport. */
export function Reveal({
  as = "div",
  index = 0,
  className,
  children,
}: {
  as?: keyof typeof tags
  /** Position within a row or list; later items start slightly later. */
  index?: number
  className?: string
  children: ReactNode
}) {
  const reduced = useReducedMotion()
  if (reduced) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }
  const Tag = tags[as]
  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.55, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

export function ScrollProgress() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  if (reduced) return null
  return (
    <m.div
      aria-hidden="true"
      data-scroll-progress=""
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-emerald-500"
      style={{ scaleX }}
    />
  )
}

/** Image that slowly zooms and drifts inside its frame while scrolling past. */
export function ParallaxImage({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  // The drift stays below half the added scale, so the frame's edges never show.
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"])
  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border bg-muted shadow-sm">
      <m.img
        src={src}
        alt={alt}
        width={720}
        height={1279}
        fetchPriority="high"
        className={className}
        style={reduced ? undefined : { scale, y }}
      />
    </div>
  )
}

/** Vertical timeline line that fills in as the list is scrolled through. */
export function TimelineList({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] })
  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-border" />
      {!reduced && (
        <m.div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-px origin-top bg-emerald-500"
          style={{ scaleY: scrollYProgress }}
        />
      )}
      <ol className="relative space-y-8 pl-6 sm:pl-8">{children}</ol>
    </div>
  )
}
