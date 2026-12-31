"use client"

import type React from "react"
import { useMemo, useState } from "react"
import { isHex } from "viem"
import { useAccount, usePublicClient, useWalletClient } from "wagmi"
import { sepolia } from "viem/chains"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { hashCertificate } from "@/lib/cert-utils"
import {
  CERTCHAIN_CONTRACT_ADDRESS,
  certChainRegistryAbi,
  isContractConfigured,
  sepoliaAddressUrl,
} from "@/lib/contract"
import { Loader2, ShieldCheck, ShieldX, Ban } from "lucide-react"

type Mode = "hash" | "json"
type Result = { state: "valid" | "revoked" | "notfound" | "error"; message: string }

const NOT_CONFIGURED =
  "CertChain contract is not configured yet. Deploy contracts/CertChainRegistry.sol to Sepolia and set NEXT_PUBLIC_CERTCHAIN_CONTRACT_ADDRESS. Nothing was checked on-chain."

export function VerifyCertificateForm() {
  const publicClient = usePublicClient()
  const { address, isConnected } = useAccount()
  const { data: wallet } = useWalletClient()
  const [mode, setMode] = useState<Mode>("json")
  const [hashInput, setHashInput] = useState("")
  const [payload, setPayload] = useState("")
  const [result, setResult] = useState<Result | null>(null)
  const [loading, setLoading] = useState(false)
  const [revoking, setRevoking] = useState(false)
  const [lastHash, setLastHash] = useState<`0x${string}` | null>(null)

  const canSubmit = useMemo(
    () => (mode === "hash" ? hashInput.trim().length > 0 : payload.trim().length > 0),
    [mode, hashInput, payload],
  )

  async function resolveHash(): Promise<`0x${string}`> {
    if (mode === "hash") {
      const h = hashInput.trim()
      if (!isHex(h) || h.length !== 66) throw new Error("Enter a 32-byte certificate hash (0x + 64 hex characters).")
      return h as `0x${string}`
    }
    const obj = JSON.parse(payload)
    if (obj?.contentHash && isHex(obj.contentHash) && obj.contentHash.length === 66) {
      if (obj.studentName && obj.institution && obj.course && obj.issueDate && obj.issuer) {
        const computed = await hashCertificate(obj)
        if (computed.toLowerCase() !== String(obj.contentHash).toLowerCase()) {
          throw new Error("Payload fields do not match its contentHash — the certificate data was modified.")
        }
        return computed
      }
      return obj.contentHash as `0x${string}`
    }
    return hashCertificate(obj)
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit || loading) return
    setLoading(true)
    setResult(null)
    try {
      if (!isContractConfigured || !CERTCHAIN_CONTRACT_ADDRESS) throw new Error(NOT_CONFIGURED)
      if (!publicClient) throw new Error("No Sepolia public client available.")
      const hash = await resolveHash()
      setLastHash(hash)
      const [valid, revoked, issuer, issuedAt] = await publicClient.readContract({
        address: CERTCHAIN_CONTRACT_ADDRESS,
        abi: certChainRegistryAbi,
        functionName: "verify",
        args: [hash],
      })
      if (valid) {
        setResult({
          state: "valid",
          message: `Certificate verified on Sepolia. Issuer ${issuer} · Issued ${new Date(Number(issuedAt) * 1000).toLocaleString()} · Hash ${hash}`,
        })
      } else if (revoked) {
        setResult({ state: "revoked", message: `This certificate was registered by ${issuer} but has been revoked. It is not valid.` })
      } else {
        setResult({
          state: "notfound",
          message: "No certificate with this hash is registered in the CertChain contract. It may be modified, unissued, or on another network.",
        })
      }
    } catch (err: any) {
      setResult({ state: "error", message: err?.shortMessage || err?.message || "Verification could not be completed." })
    } finally {
      setLoading(false)
    }
  }

  async function onRevoke() {
    if (!lastHash || revoking) return
    setRevoking(true)
    try {
      if (!isContractConfigured || !CERTCHAIN_CONTRACT_ADDRESS) throw new Error(NOT_CONFIGURED)
      if (!isConnected || !address || !wallet || !publicClient) {
        throw new Error("Connect the issuer wallet first — only the certificate issuer or contract owner can revoke.")
      }
      const txHash = await wallet.writeContract({
        chain: sepolia,
        account: address,
        address: CERTCHAIN_CONTRACT_ADDRESS,
        abi: certChainRegistryAbi,
        functionName: "revoke",
        args: [lastHash],
      })
      await publicClient.waitForTransactionReceipt({ hash: txHash })
      setResult({ state: "revoked", message: `Certificate revoked. Tx ${txHash}` })
    } catch (err: any) {
      setResult({ state: "error", message: err?.shortMessage || err?.message || "Revocation failed." })
    } finally {
      setRevoking(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid min-w-0 gap-4">
      {!isContractConfigured && (
        <Alert variant="destructive">
          <AlertTitle>Contract not configured</AlertTitle>
          <AlertDescription>{NOT_CONFIGURED}</AlertDescription>
        </Alert>
      )}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Verification mode">
        <Button type="button" className="flex-1 sm:flex-none" variant={mode === "json" ? "default" : "outline"} onClick={() => setMode("json")} aria-pressed={mode === "json"}>
          Verify by JSON
        </Button>
        <Button type="button" className="flex-1 sm:flex-none" variant={mode === "hash" ? "default" : "outline"} onClick={() => setMode("hash")} aria-pressed={mode === "hash"}>
          Verify by Hash
        </Button>
      </div>

      {mode === "hash" ? (
        <div className="grid gap-1.5">
          <Label htmlFor="cert-hash">Certificate Hash</Label>
          <Input id="cert-hash" placeholder="0x…" value={hashInput} onChange={(e) => setHashInput(e.target.value)} className="font-mono text-base break-all sm:text-sm" autoComplete="off" autoCapitalize="off" spellCheck={false} />
        </div>
      ) : (
        <div className="grid gap-1.5">
          <Label htmlFor="json">Verifier JSON</Label>
          <Textarea
            id="json"
            rows={10}
            className="max-w-full font-mono text-base leading-6 break-all sm:text-sm" autoComplete="off" autoCapitalize="off" spellCheck={false}
            placeholder={'{\n  "studentName": "Jane Doe",\n  "institution": "Example University",\n  "course": "BSc CS",\n  "issueDate": "2026-01-15",\n  "issuer": "Registrar"\n}'}
            value={payload}
            onChange={(e) => setPayload(e.target.value)}
          />
        </div>
      )}

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button type="submit" className="w-full sm:w-auto" disabled={!canSubmit || loading}>
          {loading ? <Loader2 className="mr-2 size-4 animate-spin" aria-hidden /> : <ShieldCheck className="mr-2 size-4" aria-hidden />}
          {loading ? "Verifying…" : "Verify"}
        </Button>
        {result?.state === "valid" && lastHash && (
          <Button type="button" variant="destructive" className="w-full sm:w-auto" onClick={onRevoke} disabled={revoking}>
            {revoking ? <Loader2 className="mr-2 size-4 animate-spin" aria-hidden /> : <Ban className="mr-2 size-4" aria-hidden />}
            Revoke (issuer only)
          </Button>
        )}
      </div>

      {result && (
        <Alert variant={result.state === "valid" ? "default" : "destructive"}>
          {result.state === "valid" ? <ShieldCheck className="size-4" aria-hidden /> : <ShieldX className="size-4" aria-hidden />}
          <AlertTitle>
            {result.state === "valid" ? "Verified" : result.state === "revoked" ? "Revoked" : result.state === "notfound" ? "Not found" : "Could not verify"}
          </AlertTitle>
          <AlertDescription className="break-all">{result.message}</AlertDescription>
        </Alert>
      )}

      {CERTCHAIN_CONTRACT_ADDRESS && (
        <p className="min-w-0 text-xs break-all text-muted-foreground">
          Registry:{" "}
          <a className="underline break-all" href={sepoliaAddressUrl(CERTCHAIN_CONTRACT_ADDRESS)} target="_blank" rel="noreferrer">
            {CERTCHAIN_CONTRACT_ADDRESS}
          </a>{" "}
          on Ethereum Sepolia
        </p>
      )}
    </form>
  )
}

export default VerifyCertificateForm
