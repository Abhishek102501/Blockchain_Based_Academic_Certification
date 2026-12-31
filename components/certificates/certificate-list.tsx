"use client"

import React from "react"
import { getLocalCerts } from "@/lib/local-index"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw, Copy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function CertificateList() {
  const [tick, setTick] = React.useState(0)
  const data = React.useMemo(() => getLocalCerts(), [tick])
  const { toast } = useToast()

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="min-w-0 text-base font-medium break-words sm:text-lg">Issued (this device)</h2>
        <Button variant="outline" onClick={() => setTick((t) => t + 1)}>
          <RefreshCw className="mr-2 size-4" aria-hidden />
          Refresh
        </Button>
      </div>

      {data?.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {data.map((c) => (
            <Card key={c.txHash} className="min-w-0 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-pretty break-words">{c.studentName}</CardTitle>
              </CardHeader>
              <CardContent className="grid min-w-0 gap-2 text-sm">
                <Row label="Institution" value={c.institution} />
                <Row label="Course" value={c.course} />
                <Row label="Issued" value={c.issueDate} />
                {c.grade ? <Row label="Grade" value={c.grade} /> : null}
                <Row label="Issuer" value={c.issuer} />
                <Row label="Block #" value={String(c.blockNumber ?? "—")} />
                <Row label="Tx Hash" value={truncate(c.txHash)} copyable full={c.txHash} />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          No certificates yet. Issue one to see it here.
        </p>
      )}
    </div>
  )
}

function Row({ label, value, copyable, full }: { label: string; value: string; copyable?: boolean; full?: string }) {
  const { toast } = useToast()
  async function copy() {
    if (!full && !value) return
    await navigator.clipboard.writeText(full ?? value)
    toast({ title: "Copied", description: `${label} copied to clipboard.` })
  }
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <span className="ml-auto min-w-0 text-right font-mono text-xs break-all" title={full ?? value}>{value}</span>
      {copyable ? (
        <Button variant="outline" size="sm" onClick={copy} className="shrink-0 bg-transparent">
          <Copy className="mr-2 size-4" aria-hidden /> Copy
        </Button>
      ) : null}
    </div>
  )
}

function truncate(s: string, n = 12) {
  if (s.length <= n + 2) return s
  return `${s.slice(0, 6)}…${s.slice(-4)}`
}

export { CertificateList }
