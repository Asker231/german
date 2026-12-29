import { useId, useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import { profile } from "@/content"
import { cn } from "@/lib/utils"

function FaqItem({
  index,
  question,
  answer,
}: {
  index: number
  question: string
  answer: string
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <li className="rounded-2xl border bg-card">
      <h3>
        <button
          type="button"
          className="flex min-h-14 w-full items-center gap-4 px-4 py-3 text-left"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="w-6 shrink-0 text-sm font-medium text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1 text-base font-medium">{question}</span>
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "size-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-hidden={open ? undefined : true}
        inert={open ? undefined : true}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="px-4 pb-4 pl-14 text-sm leading-relaxed text-muted-foreground">{answer}</p>
        </div>
      </div>
    </li>
  )
}

export function FaqSection() {
  return (
    <section
      id="faq"
      className="rise mx-[calc((100%-min(48rem,calc(100vw-2.5rem)))/2)] mt-12 w-[min(48rem,calc(100vw-2.5rem))] scroll-mt-24"
      style={{ animationDelay: "480ms" }}
    >
      <h2 className="text-xl font-medium tracking-tight">Вопросы</h2>
      <ul className="mt-6 space-y-3">
        {profile.faq.map((item, index) => (
          <FaqItem key={item.question} index={index} question={item.question} answer={item.answer} />
        ))}
      </ul>
    </section>
  )
}
