"use client"

import { motion } from "framer-motion"
import { ShieldCheck, Link2, ClipboardList, Share2 } from "lucide-react"
import { Card } from "@/components/ui/card"

const items = [
  {
    icon: ShieldCheck,
    title: "Tamper-Evident",
    desc: "Certificate fingerprints are stored immutably, enabling robust verification.",
  },
  {
    icon: Link2,
    title: "Easy Verification",
    desc: "Verify with a transaction hash or a portable JSON payload anywhere.",
  },
  {
    icon: ClipboardList,
    title: "Simple Issuance",
    desc: "Issue new certificates with clean forms and instant feedback.",
  },
  {
    icon: Share2,
    title: "Shareable",
    desc: "Share a certificate reference so employers can independently verify.",
  },
]

export function FeatureCards() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item, i) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.25, ease: "easeOut", delay: i * 0.05 }}
            >
              <Card className="h-full border bg-card p-4 text-card-foreground sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="inline-flex shrink-0 rounded-md border bg-muted p-2 text-muted-foreground">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-medium">{item.title}</h3>
                    <p className="mt-1 text-sm break-words text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
