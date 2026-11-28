import { contacts } from "@/content"

const icons = {
  vk: (
    <path d="M4 7.5h2.2c.1 2.4 1.1 3.6 2 4.2V7.5h2.1v2.4c.8-.1 1.7-1.1 2-2.4h2.1c-.3 1.7-1.4 2.7-2.2 3.2.8.4 2.1 1.3 2.6 3.3h-2.3c-.4-1.4-1.4-2.4-2.2-2.6v2.6H8.2V12c-.9.2-2 1.2-2.4 2.6H3.6c.5-1.8 1.8-2.9 2.6-3.4C5.4 10.6 4.2 9.4 4 7.5Z" />
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  youtube: (
    <>
      <rect x="3" y="7" width="18" height="10" rx="3" />
      <path d="M11 10.2v3.6l3.2-1.8-3.2-1.8Z" fill="currentColor" stroke="none" />
    </>
  ),
  tiktok: (
    <path d="M14 5c.4 2.2 1.8 3.6 4 3.8v2.2c-1.4 0-2.7-.4-3.8-1.2v5.4a4.6 4.6 0 1 1-4-4.6v2.3a2.4 2.4 0 1 0 1.8 2.3V5H14Z" />
  ),
  facebook: <path d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v6h3v-6h2.2l.8-3H13V9c0-.6.4-1 1-1Z" />,
  telegram: <path d="M19.8 6.2 4.6 11.4c-1 .4-1 1 .2 1.3l3.9 1.2 1.5 4.6c.2.5.1.7.6.7.3 0 .5-.1.7-.4l2.1-2 4.1 3c.8.4 1.3.2 1.5-.7l2.7-12.2c.3-1.1-.4-1.6-1.1-1.3ZM8.8 13.6l8.4-5.2c.4-.3.8-.1.5.2l-7 6.3-.3 3.1-1.6-4.4Z" />,
} as const

function SocialIcon({ id }: { id: keyof typeof icons }) {
  const filled = id === "vk" || id === "tiktok" || id === "facebook" || id === "telegram"
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
      <g
        fill={filled ? "currentColor" : "none"}
        stroke={filled ? "none" : "currentColor"}
        strokeWidth={filled ? undefined : 1.6}
      >
        {icons[id]}
      </g>
    </svg>
  )
}

export function ContactsSection() {
  const { lon, lat, zoom } = contacts.map
  const mapSrc = `https://yandex.ru/map-widget/v1/?ll=${lon}%2C${lat}&z=${zoom}&pt=${lon},${lat},pm2rdm&l=map`

  return (
    <section
      id="contacts"
      className="rise mt-12 scroll-mt-24"
      style={{ animationDelay: "640ms" }}
    >
      <h2 className="text-xl font-medium tracking-tight">Контакты</h2>
      <dl className="mt-6 space-y-4">
        <div>
          <dt className="text-sm font-medium">Телефон</dt>
          <dd className="mt-1">
            <a href={contacts.phoneHref} className="text-sm text-muted-foreground">
              {contacts.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-medium">Адрес</dt>
          <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{contacts.address}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium">Почта</dt>
          <dd className="mt-1">
            <a href={`mailto:${contacts.email}`} className="text-sm text-muted-foreground">
              {contacts.email}
            </a>
          </dd>
        </div>
      </dl>
      <ul className="mt-6 flex flex-wrap gap-2">
        {contacts.socials.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="inline-flex size-11 items-center justify-center rounded-full border"
            >
              <SocialIcon id={item.id} />
            </a>
          </li>
        ))}
      </ul>
      <iframe
        title="Карта"
        src={mapSrc}
        loading="lazy"
        className="mt-6 aspect-[4/3] w-full rounded-2xl border"
      />
    </section>
  )
}
