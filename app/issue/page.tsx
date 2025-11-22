"use client"

import { Card } from "@/components/ui/card"
import { IssueCertificateForm } from "@/components/certificates/issue-certificate-form"
import { SectionHeader } from "@/components/ui/section-header"
import { ConnectButton } from "@/components/wallet/connect-button"

export default function IssuePage() {
  return (
    <main className="container mx-auto max-w-3xl px-4 py-8">
      <SectionHeader title="Issue Certificate" subtitle="Create a new academic certificate and publish it." />

      <div className="mb-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900 dark:bg-yellow-950">
        <p className="mb-3 text-sm font-medium text-yellow-900 dark:text-yellow-100">Step 1: Connect Your Wallet</p>
        <ConnectButton />
      </div>

      <Card className="p-6 bg-card text-card-foreground">
        <IssueCertificateForm />
      </Card>
    </main>
  )
}
