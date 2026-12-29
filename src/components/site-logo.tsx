import { cn } from "@/lib/utils"

export function SiteLogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      fill="none"
    >
      <circle cx="16" cy="16" r="13.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16" cy="16" r="2.1" fill="currentColor" />
      <path
        d="M16 4.2v23.6M4.2 16h23.6M7.6 7.6l16.8 16.8M24.4 7.6 7.6 24.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="16" cy="4.4" r="1.35" fill="currentColor" />
      <circle cx="27.6" cy="16" r="1.35" fill="currentColor" />
      <circle cx="16" cy="27.6" r="1.35" fill="currentColor" />
      <circle cx="4.4" cy="16" r="1.35" fill="currentColor" />
    </svg>
  )
}

export function SiteLogo({
  name,
  className,
  markClassName,
}: {
  name: string
  className?: string
  markClassName?: string
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <SiteLogoMark className={cn("size-7", markClassName)} />
      <span>{name}</span>
    </span>
  )
}
