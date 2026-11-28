import { profile } from "@/content"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const controlClassName =
  "static top-auto right-auto bottom-auto left-auto my-0 size-11 translate-none"

export function WorkCarousel() {
  return (
    <Carousel
      opts={{ align: "start", containScroll: "trimSnaps" }}
      id="objects"
      aria-label="Объекты"
      className="rise mt-12 scroll-mt-24"
      style={{ animationDelay: "320ms" }}
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-medium tracking-tight">Объекты</h2>
        <div className="flex gap-2">
          <CarouselPrevious
            aria-label="Предыдущий слайд"
            className={controlClassName}
          />
          <CarouselNext
            aria-label="Следующий слайд"
            className={controlClassName}
          />
        </div>
      </div>

      <CarouselContent className="mt-4">
        {profile.slides.map((slide, index) => (
          <CarouselItem key={slide.title}>
            <article className="flex min-h-44 flex-col justify-between rounded-2xl border bg-card p-5">
              <p className="text-sm text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div className="mt-8">
                <h3 className="text-lg font-medium">{slide.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {slide.text}
                </p>
              </div>
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
