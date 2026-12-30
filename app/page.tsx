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
    <main className="min-h-dvh">
      <header className="border-b bg-card">
        <div className="mx-auto max-w-5xl px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CertChainLogo className="size-11 shrink-0 drop-shadow-[0_0_18px_rgba(34,211,238,0.35)]" />
            <div>
              <h1 className="text-balance text-2xl font-semibold tracking-tight">
                Cert
                <span className="bg-gradient-to-r from-cyan-400 to-teal-300 bg-clip-text text-transparent">Chain</span>
              </h1>
              <p className="text-sm text-muted-foreground">Trusted credentials. Verified forever. · Sepolia testnet</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ConnectButton />
            <ModeToggle />
          </div>
        </div>
      </header>

      <Hero />
      <FeatureCards />

      <section className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
          <Button asChild className="min-w-44">
            <Link href="/issue" aria-label="Go to Issue Certificate">
              Issue Certificate
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="secondary" className="min-w-44">
            <Link href="/verify" aria-label="Go to Verify Certificate">
              Verify Certificate
            </Link>
          </Button>
          <Button asChild variant="outline" className="min-w-44 bg-transparent">
            <Link href="/certificates" aria-label="View My Certificates">
              My Certificates
            </Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-12">
        <h2 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">How it works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
            <div className="text-sm text-muted-foreground">Step 1</div>
            <h3 className="mt-1 text-base font-medium">Prepare</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Collect student details and award data to generate a content hash.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
            <div className="text-sm text-muted-foreground">Step 2</div>
            <h3 className="mt-1 text-base font-medium">Issue On‑Chain</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              An authorized issuer registers only the certificate hash in the CertChainRegistry contract — no personal data on-chain.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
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
