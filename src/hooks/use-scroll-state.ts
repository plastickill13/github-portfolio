import { useEffect, useState } from "react"

/** Tracks whether the page has left the top, and which section is in view. */
export function useScrollState(sectionIds: readonly string[]) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    let frame = 0

    function update() {
      frame = 0
      setScrolled(window.scrollY > 16)

      const line = window.innerHeight * 0.4
      let current: string | null = null
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      // The last section may be too short to reach the line.
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? (sectionIds.at(-1) ?? null) : current)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [sectionIds])

  return { scrolled, active }
}
