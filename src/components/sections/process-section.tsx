import { profile } from "@/content"

export function ProcessSection() {
  const last = profile.steps.length - 1

  return (
    <section
      id="process"
      className="rise mx-[calc((100%-min(48rem,calc(100vw-2.5rem)))/2)] mt-12 w-[min(48rem,calc(100vw-2.5rem))] scroll-mt-24"
      style={{ animationDelay: "400ms" }}
    >
      <h2 className="text-xl font-medium tracking-tight">Как работаем</h2>
      <ol className="relative mt-6">
        <span
          aria-hidden="true"
          className="absolute top-5 bottom-5 left-5 w-px bg-primary/35"
        />
        {profile.steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-4 pb-4 last:pb-0">
            <span
              className={
                index === last
                  ? "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground"
                  : "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border bg-background text-sm font-medium text-primary"
              }
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="card-hover min-w-0 flex-1 rounded-2xl border bg-card px-4 py-4">
              <h3 className="text-base font-medium">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
