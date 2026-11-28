import { useId, useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import { profile } from "@/content"
import { cn } from "@/lib/utils"

function PrivacyItem({ title, text }: { title: string; text: string }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div>
      <h3>
        <button
          type="button"
          className="flex min-h-11 w-full items-center justify-between gap-4 py-3 text-left text-base font-medium"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
        >
          {title}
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
          <p className="pb-4 text-sm leading-relaxed text-muted-foreground">{text}</p>
        </div>
      </div>
    </div>
  )
}

export function PrivacySection() {
  return (
    <section
      id="privacy"
      className="rise mt-12 scroll-mt-24"
      style={{ animationDelay: "720ms" }}
    >
      <h2 className="text-xl font-medium tracking-tight">Политика конфиденциальности</h2>
      <div className="mt-4 divide-y border-y">
        {profile.privacy.map((item) => (
          <PrivacyItem key={item.title} title={item.title} text={item.text} />
        ))}
      </div>
    </section>
  )
}
