"use client"

interface SectionHeaderProps {
  title: string
  subtitle?: string
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <header className="mb-5 min-w-0 sm:mb-6">
      <h1 className="text-balance text-[clamp(1.5rem,6vw,1.875rem)] leading-tight font-semibold tracking-tight">{title}</h1>
      {subtitle ? <p className="mt-2 max-w-2xl text-pretty text-sm break-words text-muted-foreground sm:text-base">{subtitle}</p> : null}
    </header>
  )
}
