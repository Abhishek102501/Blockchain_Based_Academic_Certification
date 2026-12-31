"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { GraduationCap, Upload, ShieldCheck, FileSearch } from "lucide-react"
import { AnimatedButton } from "@/components/ui/animated-button"

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 sm:pt-12 lg:px-8 lg:pt-16 lg:pb-12">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h1
          className="text-balance text-[clamp(1.75rem,7vw,3.25rem)] leading-[1.12] font-semibold tracking-tight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          Academic credentials, secured by blockchain.
        </motion.h1>
        <motion.p
          className="mx-auto mt-4 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.08 }}
        >
          Issue, manage, and verify academic certificates with cryptographic integrity and transparent verification.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut", delay: 0.12 }}
        >
          <Link href="/issue" className="w-full sm:w-auto" aria-label="Go to issue certificate form">
            <AnimatedButton variant="default" iconLeft={<Upload className="size-4" />}>
              Issue Certificate
            </AnimatedButton>
          </Link>
          <Link href="/verify" className="w-full sm:w-auto" aria-label="Go to verify certificate">
            <AnimatedButton variant="secondary" iconLeft={<ShieldCheck className="size-4" />}>
              Verify Certificate
            </AnimatedButton>
          </Link>
          <Link href="/certificates" className="w-full sm:w-auto" aria-label="Go to certificates list">
            <AnimatedButton variant="outline" iconLeft={<FileSearch className="size-4" />}>
              View Certificates
            </AnimatedButton>
          </Link>
        </motion.div>

        <motion.div
          className="mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-2 text-center text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.22, duration: 0.2 }}
        >
          <GraduationCap className="size-4" aria-hidden />
          <span className="sr-only">{"Graduation cap icon"}</span>
          <span>Built for universities, colleges, and certifying bodies</span>
        </motion.div>
      </div>
    </section>
  )
}
