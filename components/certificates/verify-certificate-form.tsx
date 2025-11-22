"use client"

import type React from "react"
import { useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { usePublicClient } from "wagmi"
import { tryDecodeOnChainData, hashCertificate } from "@/lib/cert-utils"
import { Loader2, ShieldCheck } from "lucide-react"

type Mode = "tx" | "json"

const VerifyCertificateForm = () => {
  const publicClient = usePublicClient()
  const [mode, setMode] = useState<Mode>("tx")
  const [txHash, setTxHash] = useState("")
  const [payload, setPayload] = useState("")
  const [result, setResult] = useState<null | { ok: boolean; message: string }>(null)
  const [loading, setLoading] = useState(false)

  const canSubmit = useMemo(() => {
    return mode === "tx" ? txHash.trim().length > 0 : payload.trim().length > 0
  }, [mode, txHash, payload])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit || loading) return
    setLoading(true)
    setResult(null)
    try {
      if (mode === "tx") {
        if (!publicClient) throw new Error("No public client")
        const tx = await publicClient.getTransaction({ hash: txHash.trim() as `0x${string}` })
        const decoded = tryDecodeOnChainData(tx.input)
        setResult(
          decoded
            ? {
                ok: true,
                message: `Valid on-chain envelope • Hash ${decoded.h.slice(0, 10)}… • Block #${tx.blockNumber}`,
              }
            : { ok: false, message: "No recognizable certificate payload in tx input." },
        )
      } else {
        // JSON verification: require tx hash to compare content hash vs payload
        const obj = JSON.parse(payload)
        const computed = await hashCertificate(obj)
        if (!publicClient) throw new Error("No public client")
        const tx = await publicClient.getTransaction({ hash: (txHash || "").trim() as `0x${string}` })
        const decoded = tryDecodeOnChainData(tx.input)
        if (decoded && decoded.h.toLowerCase() === computed.toLowerCase()) {
          setResult({
            ok: true,
            message: `Content matches on-chain hash • Tx ${tx.hash.slice(0, 10)}… • Block #${tx.blockNumber}`,
          })
        } else {
          setResult({ ok: false, message: "Content does not match the on-chain transaction." })
        }
      }
    } catch (err: any) {
      setResult({ ok: false, message: err?.shortMessage || err?.message || "Verification failed." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant={mode === "tx" ? "default" : "outline"}
          onClick={() => setMode("tx")}
          aria-pressed={mode === "tx"}
        >
          Verify by Tx Hash
        </Button>
        <Button
          type="button"
          variant={mode === "json" ? "default" : "outline"}
          onClick={() => setMode("json")}
          aria-pressed={mode === "json"}
        >
          Verify by JSON
        </Button>
      </div>

      {mode === "tx" ? (
        <div className="grid gap-1.5">
          <Label htmlFor="tx-hash">Transaction Hash</Label>
          <Input id="tx-hash" placeholder="0x..." value={txHash} onChange={(e) => setTxHash(e.target.value)} />
        </div>
      ) : (
        <div className="grid gap-1.5">
          <Label htmlFor="json">Verifier JSON</Label>
          <Textarea
            id="json"
            rows={10}
            className="font-mono text-xs leading-6"
            placeholder={
              '{\n  "studentName": "Jane Doe",\n  "institution": "Example University",\n  "course": "BSc CS",\n  "issueDate": "2025-10-05",\n  "grade": "A+",\n  "issuer": "Registrar",\n  "notes": "Optional"\n}'
            }
            value={payload}
            onChange={(e) => setPayload(e.target.value)}
          />
          <Label htmlFor="tx-hash-json">Transaction Hash</Label>
          <Input id="tx-hash-json" placeholder="0x..." value={txHash} onChange={(e) => setTxHash(e.target.value)} />
        </div>
      )}

      <div>
        <Button type="submit" disabled={!canSubmit || loading}>
          {loading ? (
            <Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
          ) : (
            <ShieldCheck className="mr-2 size-4" aria-hidden />
          )}
          {loading ? "Verifying..." : "Verify"}
        </Button>
      </div>

      {result && (
        <Alert variant={result.ok ? "default" : "destructive"}>
          <AlertTitle>{result.ok ? "Valid" : "Invalid"}</AlertTitle>
          <AlertDescription>{result.message}</AlertDescription>
        </Alert>
      )}
    </form>
  )
}

function truncate(s: string, n = 10) {
  if (s.length <= n + 2) return s
  return `${s.slice(0, 6)}…${s.slice(-4)}`
}

export { VerifyCertificateForm }
export default VerifyCertificateForm
