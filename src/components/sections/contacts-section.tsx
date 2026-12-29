import { contacts } from "@/content"

export function ContactsSection() {
  return (
    <section
      id="contacts"
      className="rise mt-12 scroll-mt-24"
      style={{ animationDelay: "560ms" }}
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
          <dt className="text-sm font-medium">Почта</dt>
          <dd className="mt-1">
            <a href={`mailto:${contacts.email}`} className="text-sm text-muted-foreground">
              {contacts.email}
            </a>
          </dd>
        </div>
      </dl>
    </section>
  )
}
