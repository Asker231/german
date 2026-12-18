import { profile } from "@/content"

export function ProcessSection() {
  return (
    <section id="process" className="rise mt-12 scroll-mt-24" style={{ animationDelay: "400ms" }}>
      <h2 className="text-xl font-medium tracking-tight">Как работаем</h2>
      <ol className="mt-6 space-y-6">
        {profile.steps.map((step, index) => (
          <li key={step.title}>
            <p className="text-sm text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-1 text-base font-medium">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
