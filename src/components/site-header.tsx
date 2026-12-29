import { useEffect, useRef, useState, type MouseEvent } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"
import { SiteLogo } from "@/components/site-logo"
import { contacts, profile } from "@/content"

const links = [
  { href: "#about", label: "О нас" },
  { href: "#services", label: "Услуги" },
  { href: "#objects", label: "Объекты" },
  { href: "#process", label: "Этапы" },
  { href: "#faq", label: "Вопросы" },
  { href: "#contacts", label: "Контакты" },
]

function onNavClick(event: MouseEvent<HTMLAnchorElement>) {
  const href = event.currentTarget.getAttribute("href")
  if (!href?.startsWith("#")) return

  const target = document.getElementById(href.slice(1))
  if (!target) return

  event.preventDefault()
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  })
  history.pushState(null, "", href)
}

function BurgerButton({
  open,
  onClick,
}: {
  open: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className="inline-flex size-11 items-center justify-center md:hidden"
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label={open ? "Закрыть меню" : "Открыть меню"}
      onClick={onClick}
    >
      <span className="flex w-5 flex-col gap-1.5">
        <span
          className={cn(
            "h-0.5 bg-current transition-transform duration-200 ease-out motion-reduce:transition-none",
            open && "translate-y-2 rotate-45",
          )}
        />
        <span
          className={cn(
            "h-0.5 bg-current transition-opacity duration-150 motion-reduce:transition-none",
            open && "opacity-0",
          )}
        />
        <span
          className={cn(
            "h-0.5 bg-current transition-transform duration-200 ease-out motion-reduce:transition-none",
            open && "-translate-y-2 -rotate-45",
          )}
        />
      </span>
    </button>
  )
}

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight - 80)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    setOpen(false)
    onNavClick(event)
  }

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const onPointer = (event: PointerEvent) => {
      const header = headerRef.current
      if (header && event.target instanceof Node && !header.contains(event.target)) {
        setOpen(false)
      }
    }
    const desktop = window.matchMedia("(min-width: 768px)")
    const onResize = () => {
      if (desktop.matches) setOpen(false)
    }

    window.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    desktop.addEventListener("change", onResize)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
      desktop.removeEventListener("change", onResize)
    }
  }, [open])

  return (
    <header
      ref={headerRef}
      className={cn(
        "enter-down fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 motion-reduce:transition-none",
        solid || open
          ? "border-border bg-background text-foreground"
          : "border-transparent bg-transparent text-white",
      )}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
        <a href="#top" onClick={navigate} className="text-sm font-medium">
          <SiteLogo name={profile.name} />
        </a>

        <div className="flex items-center">
          <nav className="mr-2 hidden items-center gap-x-5 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={navigate} className="py-2 text-sm">
                {link.label}
              </a>
            ))}
            <Button className="ml-1 h-11 px-4" asChild>
              <a href={contacts.phoneHref}>Позвонить</a>
            </Button>
          </nav>

          <ThemeToggle />
          <BurgerButton open={open} onClick={() => setOpen((current) => !current)} />
        </div>
      </div>

      {open ? (
        <nav
          id="site-menu"
          className="menu-in absolute inset-x-0 top-full flex flex-col border-b bg-background px-5 py-2 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={navigate}
              className="flex h-11 items-center text-base"
            >
              {link.label}
            </a>
          ))}
          <Button className="mt-1 mb-2 h-11 w-fit px-4" asChild>
            <a href={contacts.phoneHref} onClick={() => setOpen(false)}>
              Позвонить
            </a>
          </Button>
        </nav>
      ) : null}
    </header>
  )
}
