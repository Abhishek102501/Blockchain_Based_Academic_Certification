"use client"

import { Button } from "@/components/ui/button"

import type React from "react"
import { useState, useMemo } from "react"
import { AnimatedButton } from "@/components/ui/animated-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAccount, usePublicClient, useWalletClient } from "wagmi"
import { sepolia } from "viem/chains"
import { hashCertificate } from "@/lib/cert-utils"
import { CERTCHAIN_CONTRACT_ADDRESS, certChainRegistryAbi, isContractConfigured, } from "@/lib/contract"
import { addLocalCert } from "@/lib/local-index"
import { Loader2, CheckCircle2, Copy, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"
import type { CertificateInput } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export default function IssueCertificateForm({ onIssued }: { onIssued?: () => void }) {
  const { toast } = useToast()
  const { address, isConnected } = useAccount()
  const { data: wallet } = useWalletClient()
  const publicClient = usePublicClient()
  const [form, setForm] = useState<CertificateInput>({
    studentName: "",
    institution: "",
    course: "",
    issueDate: "",
    grade: "",
    issuer: "",
    notes: "",
  })
  const [loading, setLoading] = useState(false)
  const [sharePayload, setSharePayload] = useState<string>("")
  const [lastError, setLastError] = useState<string>("")

  const isValid = useMemo(
    () =>
      form.studentName.trim() &&
      form.institution.trim() &&
      form.course.trim() &&
      form.issueDate.trim() &&
      form.issuer.trim(),
    [form],
  )

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLastError("")

    if (!isValid) {
      const msg = "Please fill in all required fields (marked with *)."
      setLastError(msg)
      toast({
        title: "Missing Information",
        description: msg,
        variant: "destructive",
      })
      return
    }

    if (loading) return

    if (!isConnected) {
      const msg = "Wallet not connected. Please click 'Connect Wallet' first."
      setLastError(msg)
      toast({
        title: "Wallet Not Connected",
        description: msg,
        variant: "destructive",
      })
      return
    }

    if (!address || !wallet || !publicClient) {
      const msg = "Wallet connection lost. Please reconnect and try again."
      setLastError(msg)
      toast({
        title: "Connection Error",
        description: msg,
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      if (!isContractConfigured || !CERTCHAIN_CONTRACT_ADDRESS) {
        throw new Error(
          "CertChain contract is not configured yet. Deploy contracts/CertChainRegistry.sol to Sepolia and set NEXT_PUBLIC_CERTCHAIN_CONTRACT_ADDRESS. No transaction was sent.",
        )
      }
      const hash = await hashCertificate(form as any)
      const txHash = await wallet.writeContract({
        chain: sepolia,
        account: address,
        address: CERTCHAIN_CONTRACT_ADDRESS,
        abi: certChainRegistryAbi,
        functionName: "issue",
        args: [hash],
      })

      const receipt = await publicClient.waitForTransactionReceipt({ hash: txHash })
      const blockNumber = Number(receipt.blockNumber)

      const payload = JSON.stringify(
        {
          studentName: form.studentName,
          institution: form.institution,
          course: form.course,
          issueDate: form.issueDate,
          grade: form.grade,
          issuer: form.issuer,
          notes: form.notes,
          contentHash: hash,
          txHash,
        },
        null,
        2,
      )
      setSharePayload(payload)

      addLocalCert({
        createdAt: Date.now(),
        contentHash: hash,
        txHash,
        blockNumber,
        studentName: form.studentName,
        institution: form.institution,
        course: form.course,
        issueDate: form.issueDate,
        grade: form.grade,
        issuer: form.issuer,
      })

      toast({
        title: "Certificate Issued Successfully",
        description: `Transaction ${txHash.slice(0, 10)}… confirmed in block #${blockNumber}`,
      })

      setForm({
        studentName: "",
        institution: "",
        course: "",
        issueDate: "",
        grade: "",
        issuer: "",
        notes: "",
      })

      onIssued?.()
    } catch (err: any) {
      const errorMsg = err?.shortMessage || err?.message || "An unexpected error occurred."
      setLastError(errorMsg)
      console.error("[Certificate Issuance Error]", err)
      toast({
        title: "Issuance Failed",
        description: errorMsg,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  function update<K extends keyof CertificateInput>(key: K, value: CertificateInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function copyPayload() {
    if (!sharePayload) return
    navigator.clipboard.writeText(sharePayload)
    toast({ title: "Copied", description: "Verifier JSON copied to clipboard." })
  }

  return (
    <form onSubmit={onSubmit} className="grid min-w-0 gap-4">
      <p className="text-xs text-muted-foreground">* Required fields</p>

      {lastError && (
        <motion.div
          className="flex gap-2 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <AlertCircle className="size-4 flex-shrink-0 text-red-600 dark:text-red-400 mt-0.5" aria-hidden />
          <p className="min-w-0 text-sm break-words [overflow-wrap:anywhere] text-red-800 dark:text-red-200">{lastError}</p>
        </motion.div>
      )}

      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor="studentName">Student Name *</Label>
        <Input
          id="studentName"
          value={form.studentName}
          onChange={(e) => update("studentName", e.target.value)}
          placeholder="Enter student full name"
        />
      </div>

      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor="institution">Institution *</Label>
          <Input
            id="institution"
            value={form.institution}
            onChange={(e) => update("institution", e.target.value)}
            placeholder="University name"
          />
        </div>
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor="course">Course *</Label>
          <Input
            id="course"
            value={form.course}
            onChange={(e) => update("course", e.target.value)}
            placeholder="Course title"
          />
        </div>
      </div>

      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor="issueDate">Issue Date *</Label>
          <Input
            id="issueDate"
            type="date"
            value={form.issueDate}
            onChange={(e) => update("issueDate", e.target.value)}
          />
        </div>
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor="grade">Grade</Label>
          <Input
            id="grade"
            placeholder="A+, 4.0, Distinction..."
            value={form.grade}
            onChange={(e) => update("grade", e.target.value)}
          />
        </div>
      </div>

      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor="issuer">Issuer *</Label>
        <Input
          id="issuer"
          placeholder="Registrar, Dept. Chair, etc."
          value={form.issuer}
          onChange={(e) => update("issuer", e.target.value)}
        />
      </div>

      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          value={form.notes ?? ""}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="Any additional information (optional)"
        />
      </div>

      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        <AnimatedButton
          type="submit"
          disabled={!isValid || loading || !isConnected}
          title={!isConnected ? "Connect wallet first" : ""}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
              Issuing...
            </>
          ) : (
            <>
              <CheckCircle2 className="mr-2 size-4" aria-hidden />
              Issue On-Chain
            </>
          )}
        </AnimatedButton>
        {!isConnected && <p className="text-xs text-destructive sm:text-sm">Wallet connection required</p>}
      </div>

      {sharePayload ? (
        <motion.div
          className="grid gap-2 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-sm font-medium text-green-900 dark:text-green-100">Certificate Issued Successfully</p>
          <p className="text-xs text-green-800 dark:text-green-200">
            Share this payload with verifiers. They can paste it into the Verify page to match on-chain content.
          </p>
          <Textarea readOnly value={sharePayload} className="max-w-full font-mono text-base leading-6 break-all sm:text-sm" rows={8} />
          <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={copyPayload}>
            <Copy className="mr-2 size-4" aria-hidden /> Copy Verifier JSON
          </Button>
        </motion.div>
      ) : null}
    </form>
  )
}

export { IssueCertificateForm }
