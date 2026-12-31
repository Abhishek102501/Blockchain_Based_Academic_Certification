"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import ModeToggle from "@/components/mode-toggle"
import { CertChainLogo } from "@/components/logo"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/issue", label: "Issue" },
  { href: "/verify", label: "Verify" },
  { href: "/certificates", label: "My Certificates" },
]

/** Shared responsive header for sub-pages: brand + theme on row 1, nav wraps below on phones. */
export function PageHeader() {
  const pathname = usePathname()
  return (
    <header className="mb-6 sm:mb-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Link
          href="/"
          aria-label="CertChain home"
          className="inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-md"
        >
          <CertChainLogo className="size-9 shrink-0 drop-shadow-[0_0_14px_rgba(34,211,238,0.35)] sm:size-10" />
          <span className="text-lg font-semibold tracking-tight sm:text-xl">
            Cert
            <span className="bg-gradient-to-r from-cyan-400 to-teal-300 bg-clip-text text-transparent">Chain</span>
          </span>
        </Link>
        <div className="ml-auto">
          <ModeToggle />
        </div>
      </div>
      <nav aria-label="Primary" className="mt-3 flex flex-wrap gap-2">
        {NAV.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 flex-1 items-center justify-center rounded-md border px-3 py-2 text-center text-sm font-medium whitespace-nowrap transition-colors sm:flex-none sm:px-4",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
