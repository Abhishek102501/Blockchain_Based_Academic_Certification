import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import ModeToggle from "@/components/mode-toggle"
import { ConnectButton } from "@/components/wallet/connect-button"
import { Hero } from "@/components/home/hero"
import { FeatureCards } from "@/components/home/feature-cards"
import { CertChainLogo } from "@/components/logo"

export default function Page() {
  return (
    <main className="min-h-dvh overflow-x-clip">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-3 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <CertChainLogo className="size-10 shrink-0 sm:size-11 drop-shadow-[0_0_18px_rgba(34,211,238,0.35)]" />
            <div>
              <h1 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
                Cert
                <span className="bg-gradient-to-r from-cyan-400 to-teal-300 bg-clip-text text-transparent">Chain</span>
              </h1>
              <p className="text-xs text-muted-foreground sm:text-sm">Trusted credentials. Verified forever.<span className="hidden min-[480px]:inline"> · Sepolia testnet</span></p>
            </div>
          </div>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
            <ConnectButton />
            <ModeToggle />
          </div>
        </div>
      </header>

      <Hero />
      <FeatureCards />

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
          <Button asChild className="w-full sm:w-auto sm:min-w-44">
            <Link href="/issue" aria-label="Go to Issue Certificate">
              Issue Certificate
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="secondary" className="w-full sm:w-auto sm:min-w-44">
            <Link href="/verify" aria-label="Go to Verify Certificate">
              Verify Certificate
            </Link>
          </Button>
          <Button asChild variant="outline" className="w-full bg-transparent sm:w-auto sm:min-w-44">
            <Link href="/certificates" aria-label="View My Certificates">
              My Certificates
            </Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
        <h2 className="text-center text-[clamp(1.375rem,5vw,1.875rem)] font-semibold tracking-tight">How it works</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="min-w-0 rounded-lg border border-border bg-card p-4 shadow-sm sm:p-5">
            <div className="text-sm text-muted-foreground">Step 1</div>
            <h3 className="mt-1 text-base font-medium">Prepare</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Collect student details and award data to generate a content hash.
            </p>
          </div>
          <div className="min-w-0 rounded-lg border border-border bg-card p-4 shadow-sm sm:p-5">
            <div className="text-sm text-muted-foreground">Step 2</div>
            <h3 className="mt-1 text-base font-medium">Issue On‑Chain</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              An authorized issuer registers only the certificate hash in the CertChainRegistry contract — no personal data on-chain.
            </p>
          </div>
          <div className="min-w-0 rounded-lg border border-border bg-card p-4 shadow-sm sm:p-5">
            <div className="text-sm text-muted-foreground">Step 3</div>
            <h3 className="mt-1 text-base font-medium">Verify</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Anyone can verify by certificate hash or JSON payload; revoked certificates report as revoked.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
