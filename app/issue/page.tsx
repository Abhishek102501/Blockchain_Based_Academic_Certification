"use client"

import { Card } from "@/components/ui/card"
import { IssueCertificateForm } from "@/components/certificates/issue-certificate-form"
import { SectionHeader } from "@/components/ui/section-header"
import { ConnectButton } from "@/components/wallet/connect-button"
import { PageHeader } from "@/components/page-header"

export default function IssuePage() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-3xl overflow-x-clip px-4 py-5 sm:px-6 sm:py-8">
      <PageHeader />
      <SectionHeader title="Issue Certificate" subtitle="Create a new academic certificate and publish it." />

      <div className="mb-6 min-w-0 rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900 dark:bg-yellow-950">
        <p className="mb-3 text-sm font-medium text-yellow-900 dark:text-yellow-100">Step 1: Connect Your Wallet</p>
        <ConnectButton />
      </div>

      <Card className="bg-card p-4 text-card-foreground sm:p-6">
        <IssueCertificateForm />
      </Card>
    </main>
  )
}
