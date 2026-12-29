import { SiteLogoMark } from "@/components/site-logo"
import { profile } from "@/content"

export function HeroSection() {
  return (
    <section className="sticky top-0 z-0 h-svh">
      <img
        src="/hero-day.jpg?v=2"
        alt=""
        className="absolute inset-0 size-full object-cover dark:hidden"
      />
      <img
        src="/hero-night.jpg?v=2"
        alt=""
        className="absolute inset-0 hidden size-full object-cover dark:block"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="rise relative z-10 mx-auto flex h-full max-w-lg items-center justify-center px-5 pt-16 pb-16 text-center text-white" style={{ animationDelay: "80ms" }}>
        <div>
          <SiteLogoMark className="mx-auto mb-5 size-14 text-white" />
          <h1 className="text-4xl font-medium tracking-tight text-balance">
            <span className="block">{profile.name}</span>
            <span className="mt-3 block text-lg font-normal leading-snug">
              {profile.headline}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/85">
            {profile.lead}
          </p>
        </div>
      </div>
    </section>
  )
}
