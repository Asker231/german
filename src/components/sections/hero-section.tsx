import { profile } from "@/content"

export function HeroSection() {
  return (
    <section className="rise pt-8" style={{ animationDelay: "80ms" }}>
      <h1 className="text-4xl font-medium tracking-tight text-balance">
        <span className="block">{profile.name}</span>
        <span className="mt-3 block text-lg font-normal leading-snug">
          {profile.headline}
        </span>
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        {profile.lead}
      </p>
    </section>
  )
}
