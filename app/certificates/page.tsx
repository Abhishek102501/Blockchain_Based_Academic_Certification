"use client"

import { Card } from "@/components/ui/card"
import { CertificateList } from "@/components/certificates/certificate-list"
import { SectionHeader } from "@/components/ui/section-header"

export default function CertificatesPage() {
  return (
    <main className="container mx-auto max-w-5xl px-4 py-8">
      <SectionHeader
        title="Certificates"
        subtitle="Browse certificates you’ve issued and quickly copy or verify details."
      />
      <Card className="p-6 bg-card text-card-foreground">
        <CertificateList />
      </Card>
    </main>
  )
}
