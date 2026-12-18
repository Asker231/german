import { ContactForm } from "@/components/contact-form"

export function ContactSection() {
  return (
    <section
      id="contact"
      className="rise mt-12 scroll-mt-24 rounded-2xl border bg-card p-5"
      style={{ animationDelay: "560ms" }}
    >
      <h2 className="text-xl font-medium tracking-tight">Обратная связь</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Оставьте контакты и где стоит колесо. Откроется WhatsApp с готовым текстом заявки.
      </p>
      <ContactForm />
    </section>
  )
}
