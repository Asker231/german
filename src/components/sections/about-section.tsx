import { profile } from "@/content"

export function AboutSection() {
  return (
    <section
      id="about"
      className="rise mt-10 scroll-mt-24"
      style={{ animationDelay: "160ms" }}
    >
      <h2 className="text-xl font-medium tracking-tight">О себе</h2>
      <ul className="mt-6 space-y-6">
        {profile.points.map((point) => (
          <li key={point.title}>
            <h3 className="text-base font-medium">{point.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {point.text}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
