"use client"

import { Card } from "@/components/ui/card"
import { VerifyCertificateForm } from "@/components/certificates/verify-certificate-form"
import { SectionHeader } from "@/components/ui/section-header"
import { PageHeader } from "@/components/page-header"

export default function VerifyPage() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-3xl overflow-x-clip px-4 py-5 sm:px-6 sm:py-8">
      <PageHeader />
      <SectionHeader title="Verify Certificate" subtitle="Validate a certificate by transaction hash or payload." />
      <Card className="bg-card p-4 text-card-foreground sm:p-6">
        <VerifyCertificateForm />
      </Card>
    </main>
  )
}
