"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ShieldCheck, FileSignature, SearchCheck, ArrowRight, Sparkles } from "lucide-react"

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.45, ease: "easeOut" },
}

const hoverScale = { whileHover: { scale: 1.03 }, whileTap: { scale: 0.98 } }

export default function InteractiveHome() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
        <motion.div className="mx-auto max-w-3xl text-center" {...fadeUp}>
          <div className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Blockchain Certificate System
          </div>

          <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
            Secure, Verifiable, and On‑Chain Academic Certificates
          </h1>
          <p className="mt-4 text-pretty text-sm text-muted-foreground sm:text-base">
            Issue and verify academic certificates using tamper‑resistant blockchain records. Fast, transparent, and
            built for trust.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <motion.div {...hoverScale}>
              <Button asChild className="w-full sm:w-auto sm:min-w-40">
                <Link href="/issue" aria-label="Go to Issue Certificate">
                  Issue Certificate
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </motion.div>

            <motion.div {...hoverScale}>
              <Button asChild variant="secondary" className="w-full sm:w-auto sm:min-w-40">
                <Link href="/verify" aria-label="Go to Verify Certificate">
                  Verify Certificate
                </Link>
              </Button>
            </motion.div>

            <motion.div {...hoverScale}>
              <Button asChild variant="outline" className="w-full bg-transparent sm:w-auto sm:min-w-40">
                <Link href="/certificates" aria-label="View My Certificates">
                  My Certificates
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 pb-10 md:pb-14 lg:pb-16">
        <motion.h2 className="text-balance text-center text-2xl font-semibold sm:text-3xl" {...fadeUp}>
          Why institutions and students choose us
        </motion.h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <motion.article
            className="rounded-lg border border-border bg-card p-5 shadow-sm"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.05 }}
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="text-base font-medium">Immutable & Trustworthy</h3>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Certificates are anchored on-chain to prevent tampering and enable instant authenticity checks.
            </p>
          </motion.article>

          <motion.article
            className="rounded-lg border border-border bg-card p-5 shadow-sm"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
          >
            <div className="flex items-center gap-3">
              <FileSignature className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="text-base font-medium">Fast Issuance</h3>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Create and publish certificates in minutes with a streamlined process and clear guidance.
            </p>
          </motion.article>

          <motion.article
            className="rounded-lg border border-border bg-card p-5 shadow-sm"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
          >
            <div className="flex items-center gap-3">
              <SearchCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="text-base font-medium">Instant Verification</h3>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Anyone can verify a certificate’s integrity with a transaction hash or shared payload.
            </p>
          </motion.article>
        </div>
      </section>

      {/* How it works */}
      <section className="container mx-auto px-4 pb-16">
        <motion.h2 className="text-balance text-center text-2xl font-semibold sm:text-3xl" {...fadeUp}>
          How it works
        </motion.h2>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              step: "1",
              title: "Prepare",
              desc: "Collect student details and award data. You’ll receive a content hash.",
            },
            {
              step: "2",
              title: "Issue On‑Chain",
              desc: "Publish the hash with a 0 ETH transaction. You get a real tx hash and block number.",
            },
            {
              step: "3",
              title: "Verify",
              desc: "Use the tx hash or shared JSON payload to confirm integrity on-chain.",
            },
          ].map((s, idx) => (
            <motion.div
              key={s.step}
              className="rounded-lg border border-border bg-card p-5 shadow-sm"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.05 * idx }}
            >
              <div className="text-sm text-muted-foreground">Step {s.step}</div>
              <h3 className="mt-1 text-base font-medium">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <motion.div {...hoverScale}>
            <Button asChild size="lg" className="w-full sm:w-auto sm:min-w-44">
              <Link href="/issue" aria-label="Start issuing a certificate">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
