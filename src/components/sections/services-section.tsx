import { useState } from "react"
import { profile } from "@/content"
import { cn } from "@/lib/utils"

type Frame = { src: string; alt: string }

const galleries: Frame[][] = [
  [
    { src: "/services/montage-1.jpg", alt: "Кран поднимает секцию обода на ступицу колеса." },
    { src: "/services/montage-2.jpg", alt: "Ступица и спицы колеса во время сборки." },
    { src: "/services/montage-3.jpg", alt: "Кабину поднимают к ободу." },
  ],
  [
    { src: "/services/commission-1.jpg", alt: "Пробный пуск вечером, шкаф управления у основания." },
    { src: "/services/commission-2.jpg", alt: "Проверка привода у оси колеса." },
    { src: "/services/commission-3.jpg", alt: "Колесо с подсветкой кабин после пуска." },
  ],
  [
    { src: "/services/supervision-1.jpg", alt: "Бригада у опоры, один указывает на узел." },
    { src: "/services/supervision-2.jpg", alt: "Двое сверяют сборку по планшету." },
    { src: "/services/supervision-3.jpg", alt: "Проверка фланца на опоре." },
  ],
  [
    { src: "/services/dismantle-1.jpg", alt: "Кран снимает секцию обода." },
    { src: "/services/dismantle-2.jpg", alt: "Секции каркаса лежат на брусьях перед вывозом." },
    { src: "/services/dismantle-3.jpg", alt: "Узлы и кабины собраны к погрузке." },
  ],
]

const sideWidth = "w-[min(10.5rem,calc((100vw-32rem)/2-0.75rem))]"

function FloatingPhoto({
  frame,
  className,
  delay,
  duration,
}: {
  frame: Frame
  className?: string
  delay: string
  duration: string
}) {
  return (
    <div className={cn("photo-in", className)} style={{ animationDelay: delay }}>
      <img
        src={frame.src}
        alt={frame.alt}
        width={720}
        height={960}
        className="float-y aspect-[3/4] w-full rounded-2xl object-cover shadow-xl"
        style={{ animationDuration: duration, animationDelay: delay }}
      />
    </div>
  )
}

export function ServicesSection() {
  const [active, setActive] = useState(0)
  const frames = galleries[active] ?? galleries[0]
  const title = profile.services[active]?.title ?? profile.services[0].title

  return (
    <section id="services" className="rise relative mt-12 scroll-mt-24" style={{ animationDelay: "240ms" }}>
      <h2 className="text-xl font-medium tracking-tight">Услуги</h2>
      <ul className="relative z-10 mt-6 space-y-3">
        {profile.services.map((service, index) => {
          const selected = index === active
          return (
            <li
              key={service.title}
              className={cn(
                "rounded-2xl border bg-card",
                selected ? "border-primary" : "border-border",
              )}
            >
              <button
                type="button"
                aria-pressed={selected}
                className="card-hover w-full rounded-2xl p-5 text-left"
                onClick={() => setActive(index)}
              >
                <h3 className="text-base font-medium">{service.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
              </button>
              {selected ? (
                <div className="flex gap-2 overflow-x-auto px-5 pb-5 md:hidden">
                  {galleries[index].map((frame) => (
                    <img
                      key={frame.src}
                      src={frame.src}
                      alt={frame.alt}
                      width={720}
                      height={960}
                      className="h-44 w-32 shrink-0 rounded-xl object-cover"
                    />
                  ))}
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>

      <div
        key={`${title}-left`}
        role="group"
        aria-label={`Кадры: ${title}`}
        className={cn(
          "pointer-events-none absolute top-16 right-[calc(100%+1rem)] hidden flex-col items-end gap-4 md:flex",
          sideWidth,
        )}
      >
        <FloatingPhoto frame={frames[0]} className="w-full" delay="0ms" duration="5.4s" />
        <FloatingPhoto frame={frames[1]} className="w-[86%]" delay="90ms" duration="6.2s" />
      </div>

      <div
        key={`${title}-right`}
        role="group"
        aria-label={`Кадры: ${title}`}
        className={cn(
          "pointer-events-none absolute top-28 left-[calc(100%+1rem)] hidden md:block",
          sideWidth,
        )}
      >
        <FloatingPhoto frame={frames[2]} className="w-full" delay="160ms" duration="5.8s" />
      </div>
    </section>
  )
}
