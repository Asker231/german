import { useState } from "react"
import { MoonIcon, SunIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Theme = "light" | "dark"

function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light"
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark")
  localStorage.setItem("theme", theme)
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme)
  const dark = theme === "dark"

  function toggle() {
    const next = dark ? "light" : "dark"
    applyTheme(next)
    setTheme(next)
  }

  return (
    <button
      type="button"
      className="relative inline-flex size-11 items-center justify-center"
      aria-label={dark ? "Включить светлую тему" : "Включить тёмную тему"}
      onClick={toggle}
    >
      <SunIcon
        className={cn(
          "absolute size-5 transition-transform duration-300 ease-out motion-reduce:transition-none",
          dark ? "scale-0 -rotate-90" : "scale-100 rotate-0",
        )}
      />
      <MoonIcon
        className={cn(
          "absolute size-5 transition-transform duration-300 ease-out motion-reduce:transition-none",
          dark ? "scale-100 rotate-0" : "scale-0 rotate-90",
        )}
      />
    </button>
  )
}
