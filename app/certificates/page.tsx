"use client"

import { Card } from "@/components/ui/card"
import { CertificateList } from "@/components/certificates/certificate-list"
import { SectionHeader } from "@/components/ui/section-header"
import { PageHeader } from "@/components/page-header"

export default function CertificatesPage() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-5xl overflow-x-clip px-4 py-5 sm:px-6 sm:py-8">
      <PageHeader />
      <SectionHeader
        title="Certificates"
        subtitle="Browse certificates you’ve issued and quickly copy or verify details."
      />
      <Card className="bg-card p-4 text-card-foreground sm:p-6">
        <CertificateList />
      </Card>
    </main>
  )
}
