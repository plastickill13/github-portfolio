import { useCallback, useEffect, useRef, useState } from "react"
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react"
import * as m from "motion/react-m"

import { Reveal } from "@/components/scroll-effects"
import { experience } from "@/data/profile"
import { cn } from "@/lib/utils"

/** Distance from the top of a job to the centre of its dot, in px. */
const DOT_CENTER = 29

/**
 * Work history whose line, dots and active job turn green with the scroll, in both directions.
 * The line's end sits 60% down the screen; a job is reached once the line touches its dot.
 */
export function ExperienceTimeline() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] })
  const [active, setActive] = useState(-1)
  // Where the line stops for reduced motion: it jumps from dot to dot instead of growing.
  const [activeFill, setActiveFill] = useState(0)

  const update = useCallback((progress: number) => {
    const list = listRef.current
    if (!list) return
    // offsetTop ignores the reveal animation's transform, so positions are stable.
    const dots = [...list.children].map((li) => (li as HTMLElement).offsetTop + DOT_CENTER)
    const index = dots.findLastIndex((dot) => dot <= progress * list.offsetHeight)
    setActive(index)
    setActiveFill(index < 0 ? 0 : dots[index] / list.offsetHeight)
  }, [])

  useMotionValueEvent(scrollYProgress, "change", update)
  useEffect(() => {
    const onResize = () => update(scrollYProgress.get())
    onResize()
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [scrollYProgress, update])

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[3px] rounded-full bg-border"
      />
      <m.div
        aria-hidden="true"
        data-timeline-fill=""
        className="absolute inset-y-0 left-0 w-[3px] origin-top rounded-full bg-emerald-500"
        style={{ scaleY: reduced ? activeFill : scrollYProgress }}
      />
      <ol ref={listRef} className="relative space-y-3 pl-5 sm:pl-7">
        {experience.map((job, i) => {
          const isActive = i === active
          const reached = i <= active
          return (
            <Reveal as="li" key={`${job.role}-${job.company}`} className="relative">
              <span
                aria-hidden="true"
                data-timeline-dot=""
                className={cn(
                  "absolute top-[22px] -left-[25.5px] size-3.5 rounded-full border-2 ring-4 transition-colors duration-300 sm:-left-[33.5px]",
                  reached
                    ? "border-emerald-500 bg-emerald-500"
                    : "border-neutral-400 bg-background dark:border-neutral-600",
                  isActive ? "ring-emerald-500/30" : "ring-background"
                )}
              />
              <div
                data-state={isActive ? "active" : reached ? "done" : "upcoming"}
                className={cn(
                  "rounded-xl border p-4 transition-colors duration-300",
                  isActive
                    ? // Darker secondary text keeps its contrast on the green tint.
                      "border-emerald-500/50 bg-emerald-500/8 [--muted-foreground:var(--color-neutral-600)] dark:[--muted-foreground:var(--color-neutral-400)]"
                    : "border-transparent"
                )}
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3
                    className={cn(
                      "font-semibold transition-colors duration-300",
                      isActive && "text-emerald-700 dark:text-emerald-400"
                    )}
                  >
                    {job.role}{" "}
                    <span className="font-normal text-muted-foreground">· {job.company}</span>
                  </h3>
                  <p className="shrink-0 text-sm text-muted-foreground">{job.period}</p>
                </div>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                  {job.description}
                </p>
              </div>
            </Reveal>
          )
        })}
      </ol>
    </div>
  )
}
