import { useState } from "react"
import { Menu } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { profile } from "@/data/profile"
import { useScrollState } from "@/hooks/use-scroll-state"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
]

const sectionIds = navItems.map((item) => item.href.slice(1))

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { scrolled, active } = useScrollState(sectionIds)

  return (
    // The outer height stays fixed so the bar can shrink without shifting the page.
    <header className="pointer-events-none sticky top-0 z-40 h-16">
      <div
        data-scrolled={scrolled}
        className={cn(
          "pointer-events-auto border-b transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none",
          scrolled ? "bg-background/95 shadow-sm backdrop-blur" : "border-transparent bg-background"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 transition-[height] duration-300 motion-reduce:transition-none sm:px-6",
            scrolled ? "h-13" : "h-16"
          )}
        >
          <a
            href="#top"
            className="flex items-center gap-2 rounded-md font-semibold tracking-tight focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <span className="grid size-7 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
              JV
            </span>
            <span>{profile.name}</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                size="sm"
                className={cn(
                  "motion-reduce:transition-none",
                  active === item.href.slice(1)
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground"
                )}
                asChild
              >
                <a
                  href={item.href}
                  aria-current={active === item.href.slice(1) ? "location" : undefined}
                >
                  {item.label}
                </a>
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription className="sr-only">Site navigation</SheetDescription>
                </SheetHeader>
                <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
                  {navItems.map((item) => (
                    <Button
                      key={item.href}
                      variant="ghost"
                      className={cn("justify-start", active === item.href.slice(1) && "bg-muted")}
                      asChild
                      onClick={() => setOpen(false)}
                    >
                      <a
                        href={item.href}
                        aria-current={active === item.href.slice(1) ? "location" : undefined}
                      >
                        {item.label}
                      </a>
                    </Button>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
