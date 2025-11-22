"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { GraduationCap, Upload, ShieldCheck, FileSearch } from "lucide-react"
import { AnimatedButton } from "@/components/ui/animated-button"

export function Hero() {
  return (
    <section className="container mx-auto px-4 pt-10 pb-8 md:pt-16 md:pb-12">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h1
          className="text-balance text-3xl font-semibold tracking-tight md:text-5xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          Secure Academic Certificates on the Blockchain
        </motion.h1>
        <motion.p
          className="mt-4 text-pretty text-muted-foreground md:text-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.08 }}
        >
          Issue, verify, and manage academic credentials with transparency and trust. A fast, usable, and modern
          experience built with best-in-class UI.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col items-center justify-center gap-3 md:flex-row"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut", delay: 0.12 }}
        >
          <Link href="/issue" aria-label="Go to issue certificate form">
            <AnimatedButton variant="default" iconLeft={<Upload className="size-4" />}>
              Issue Certificate
            </AnimatedButton>
          </Link>
          <Link href="/verify" aria-label="Go to verify certificate">
            <AnimatedButton variant="secondary" iconLeft={<ShieldCheck className="size-4" />}>
              Verify Certificate
            </AnimatedButton>
          </Link>
          <Link href="/certificates" aria-label="Go to certificates list">
            <AnimatedButton variant="outline" iconLeft={<FileSearch className="size-4" />}>
              View Certificates
            </AnimatedButton>
          </Link>
        </motion.div>

        <motion.div
          className="mt-8 inline-flex items-center justify-center gap-2 text-sm text-muted-foreground"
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
