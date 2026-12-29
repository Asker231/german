import { useState } from "react"
import { profile } from "@/content"
import { cn } from "@/lib/utils"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import sochiCover from "../../sochi-ferris.jpg"
import sochiM1 from "../../Сочи/монтаж/01.jpg"
import sochiM2 from "../../Сочи/монтаж/02.jpg"
import sochiM3 from "../../Сочи/монтаж/03.jpg"
import sochiDay from "../../Сочи/готово/01-день.jpg"
import sochiEvening from "../../Сочи/готово/02-вечер.jpg"
import abkhaziaCover from "../../abkhazia-ferris.jpg"
import abkhaziaM1 from "../../Абхазия/монтаж/01.jpg"
import abkhaziaM2 from "../../Абхазия/монтаж/02.jpg"
import abkhaziaM3 from "../../Абхазия/монтаж/03.jpg"
import abkhaziaDay from "../../Абхазия/готово/01-день.jpg"
import abkhaziaEvening from "../../Абхазия/готово/02-вечер.jpg"
import vladivostokCover from "../../vladivostok-ferris.jpg"
import vladivostokM1 from "../../Владивосток/монтаж/01.jpg"
import vladivostokM2 from "../../Владивосток/монтаж/02.jpg"
import vladivostokM3 from "../../Владивосток/монтаж/03.jpg"
import vladivostokDay from "../../Владивосток/готово/01-день.jpg"
import vladivostokEvening from "../../Владивосток/готово/02-вечер.jpg"

const photos = {
  sochi: {
    m1: sochiM1,
    m2: sochiM2,
    m3: sochiM3,
    day: sochiDay,
    evening: sochiEvening,
    cover: sochiCover,
  },
  abkhazia: {
    m1: abkhaziaM1,
    m2: abkhaziaM2,
    m3: abkhaziaM3,
    day: abkhaziaDay,
    evening: abkhaziaEvening,
    cover: abkhaziaCover,
  },
  vladivostok: {
    m1: vladivostokM1,
    m2: vladivostokM2,
    m3: vladivostokM3,
    day: vladivostokDay,
    evening: vladivostokEvening,
    cover: vladivostokCover,
  },
} as const

const controlClassName =
  "static top-auto right-auto bottom-auto left-auto my-0 size-11 translate-none"

function CitySlide({ place }: { place: (typeof profile.places)[number] }) {
  const shots = photos[place.id as keyof typeof photos];
  const [index, setIndex] = useState(place.frames.length - 1)
  const frame = place.frames[index]

  return (
    <article className="overflow-hidden rounded-2xl border bg-card">
      <div className="relative h-[min(52svh,28rem)] bg-muted">
        {place.frames.map((item, frameIndex) => (
          <img
            key={item.id}
            src={shots[item.id as keyof typeof shots]}
            alt={
              frameIndex === index
                ? `${place.title}. ${item.stage}. ${item.text}`
                : ""
            }
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              frameIndex === index ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pt-16 pb-4 text-white">
          <p className="text-xs tracking-wide uppercase">{frame.stage}</p>
          <p className="mt-1 text-lg font-medium">{place.title}</p>
        </div>
      </div>

      <div
        className="flex gap-2 overflow-x-auto px-3 py-3"
        role="group"
        aria-label={`Кадры: ${place.title}`}
        onPointerDown={(event) => event.stopPropagation()}
      >
        {place.frames.map((item, frameIndex) => {
          const selected = frameIndex === index;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              aria-label={`${item.stage}. ${item.text}`}
              className={cn(
                "size-14 shrink-0 overflow-hidden rounded-md border opacity-55 transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                selected && "opacity-100 ring-2 ring-primary",
              )}
              onClick={() => setIndex(frameIndex)}
            >
              <img
                src={shots[item.id as keyof typeof shots]}
                alt=""
                className="size-full object-cover"
              />
            </button>
          );
        })}
      </div>

      <div className="px-5 pb-5">
        <h3 className="text-lg font-medium">{place.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {frame.text}
        </p>
      </div>
    </article>
  );
}

export function WorkCarousel() {
  return (
    <Carousel
      opts={{ align: "start", containScroll: "trimSnaps" }}
      id="objects"
      aria-label="Объекты"
      className="rise mx-[calc((100%-min(48rem,calc(100vw-2.5rem)))/2)] mt-12 w-[min(48rem,calc(100vw-2.5rem))] scroll-mt-24"
      style={{ animationDelay: "320ms" }}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-medium tracking-tight">Объекты</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Стрелки меняют город. Лента кадров — ход сборки.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CarouselPrevious aria-label="Предыдущий город" className={controlClassName} />
          <CarouselNext aria-label="Следующий город" className={controlClassName} />
        </div>
      </div>

      <CarouselContent className="mt-4">
        {profile.places.map((place) => (
          <CarouselItem key={place.id}>
            <CitySlide place={place} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
