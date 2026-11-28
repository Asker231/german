import { profile } from "@/content"

export function ServicesSection() {
  return (
    <section id="services" className="rise mt-12 scroll-mt-24" style={{ animationDelay: "240ms" }}>
      <h2 className="text-xl font-medium tracking-tight">Услуги</h2>
      <ul className="mt-6 space-y-4">
        {profile.services.map((service) => (
          <li key={service.title} className="card-hover rounded-2xl border bg-card p-5">
            <h3 className="text-base font-medium">{service.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {service.text}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
