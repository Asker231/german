import { profile } from "@/content"

const links = [
  { href: "#about", label: "О себе" },
  { href: "#services", label: "Услуги" },
  { href: "#objects", label: "Объекты" },
  { href: "#process", label: "Этапы" },
  { href: "#faq", label: "Вопросы" },
  { href: "#contacts", label: "Контакты" },
  { href: "#contact", label: "Написать" },
  { href: "#privacy", label: "Политика конфиденциальности" },
]

export function SiteFooter() {
  return (
    <footer className="rise mt-12 border-t pt-6" style={{ animationDelay: "800ms" }}>
      <p className="text-sm font-medium">{profile.name}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        {profile.headline}. {profile.lead}
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="text-sm text-muted-foreground">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
