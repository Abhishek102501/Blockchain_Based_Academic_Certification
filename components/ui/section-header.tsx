"use client"

interface SectionHeaderProps {
  title: string
  subtitle?: string
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <header className="mb-6">
      <h1 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
      {subtitle ? <p className="mt-2 text-pretty text-muted-foreground md:text-base">{subtitle}</p> : null}
    </header>
  )
}
