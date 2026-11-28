import { profile } from "@/content"

export function FaqSection() {
  return (
    <section id="faq" className="rise mt-12 scroll-mt-24" style={{ animationDelay: "480ms" }}>
      <h2 className="text-xl font-medium tracking-tight">Вопросы</h2>
      <ul className="mt-6 space-y-6">
        {profile.faq.map((item) => (
          <li key={item.question}>
            <h3 className="text-base font-medium">{item.question}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
