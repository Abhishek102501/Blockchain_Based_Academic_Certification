"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import IssueCertificateForm from "./certificates/issue-certificate-form"
import VerifyCertificateForm from "./certificates/verify-certificate-form"
import CertificateList from "./certificates/certificate-list"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Award as IdCard, ShieldCheck, List } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

type View = "issue" | "verify" | "list"

export default function AppShell() {
  const [view, setView] = useState<View>("issue")

  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <nav aria-label="Primary" className="mb-6">
        <Tabs value={view} onValueChange={(v) => setView(v as View)}>
          <TabsList>
            <TabsTrigger value="issue" aria-pressed={view === "issue"} className="flex items-center gap-2">
              <IdCard className="size-4" aria-hidden /> Issue
            </TabsTrigger>
            <TabsTrigger value="verify" aria-pressed={view === "verify"} className="flex items-center gap-2">
              <ShieldCheck className="size-4" aria-hidden /> Verify
            </TabsTrigger>
            <TabsTrigger value="list" aria-pressed={view === "list"} className="flex items-center gap-2">
              <List className="size-4" aria-hidden /> My Certificates
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </nav>

      <Card>
        <CardContent className="p-6">
          <AnimatePresence mode="wait">
            {view === "issue" && (
              <motion.div
                key="issue"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <IssueCertificateForm onIssued={() => setView("list")} />
              </motion.div>
            )}
            {view === "verify" && (
              <motion.div
                key="verify"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <VerifyCertificateForm />
              </motion.div>
            )}
            {view === "list" && (
              <motion.div
                key="list"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <CertificateList />
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </section>
  )
}
