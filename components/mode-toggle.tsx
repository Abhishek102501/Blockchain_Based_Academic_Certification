"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export default function ModeToggle() {
  const { theme, setTheme, systemTheme } = useTheme()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return (
      <div className="flex min-h-11 items-center gap-2" role="group" aria-label="Theme toggle">
        <Label htmlFor="theme-toggle" className="sr-only text-sm text-muted-foreground sm:not-sr-only">
          Dark mode
        </Label>
        <div className="peer data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none disabled:cursor-not-allowed disabled:opacity-50 bg-input" />
      </div>
    )
  }

  const isDark = theme === "system" ? systemTheme === "dark" : theme === "dark"

  return (
    <div className="flex min-h-11 items-center gap-2" role="group" aria-label="Theme toggle">
      <Label htmlFor="theme-toggle" className="sr-only text-sm text-muted-foreground sm:not-sr-only">
        Dark mode
      </Label>
      <Switch
        id="theme-toggle"
        checked={!!isDark}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        aria-label="Toggle dark mode"
      />
    </div>
  )
}
