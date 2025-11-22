"use client"

import { Card } from "@/components/ui/card"
import { VerifyCertificateForm } from "@/components/certificates/verify-certificate-form"
import { SectionHeader } from "@/components/ui/section-header"

export default function VerifyPage() {
  return (
    <main className="container mx-auto max-w-3xl px-4 py-8">
      <SectionHeader title="Verify Certificate" subtitle="Validate a certificate by transaction hash or payload." />
      <Card className="p-6 bg-card text-card-foreground">
        <VerifyCertificateForm />
      </Card>
    </main>
  )
}
