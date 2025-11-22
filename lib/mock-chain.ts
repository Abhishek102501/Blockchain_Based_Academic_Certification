import type { CertificateInput, CertificateRecord } from "./types"

const STORAGE_KEY = "mock_chain_certificates"
const LAST_BLOCK_KEY = "mock_chain_last_block"

export async function issueCertificate(input: CertificateInput): Promise<{ record: CertificateRecord }> {
  const normalized = normalizePayload(input)
  const contentHash = await hashJSON(normalized)
  const now = Date.now()

  const id = randomHex(8)
  const txHash = "0x" + randomHex(64)
  const blockNumber = nextBlockNumber()

  const record: CertificateRecord = {
    id,
    ...input,
    contentHash,
    txHash,
    blockNumber,
    timestamp: now,
  }

  const list = getAll()
  list.push(record)
  setAll(list)

  return { record }
}

export function getCertificates(): CertificateRecord[] {
  return getAll()
}

export function getByTxHash(txHash: string): CertificateRecord | undefined {
  return getAll().find((r) => r.txHash.toLowerCase() === txHash.toLowerCase())
}

export async function verifyByTxHash(txHash: string): Promise<{ ok: boolean; certificate?: CertificateRecord }> {
  const cert = getByTxHash(txHash)
  return { ok: !!cert, certificate: cert }
}

export async function verifyByPayloadJSON(
  json: string,
): Promise<{ ok: boolean; certificate?: CertificateRecord; error?: string }> {
  let payload: any
  try {
    payload = JSON.parse(json)
  } catch {
    return { ok: false, error: "Invalid JSON payload." }
  }
  const normalized = normalizePayload(payload)
  if (!normalized) return { ok: false, error: "Missing required fields." }

  const hash = await hashJSON(normalized)
  const cert = getAll().find((r) => r.contentHash === hash)
  return { ok: !!cert, certificate: cert, error: cert ? undefined : "No matching content hash on chain." }
}

// utilities

function getAll(): CertificateRecord[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CertificateRecord[]) : []
  } catch {
    return []
  }
}

function setAll(list: CertificateRecord[]) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

function nextBlockNumber(): number {
  if (typeof window === "undefined") return 1
  const prev = Number.parseInt(window.localStorage.getItem(LAST_BLOCK_KEY) || "0", 10) || 0
  const next = prev + 1
  window.localStorage.setItem(LAST_BLOCK_KEY, String(next))
  return next
}

function normalizePayload(payload: any): CertificateInput | null {
  const required = ["studentName", "institution", "course", "issueDate", "issuer"]
  for (const key of required) {
    if (!payload?.[key] || String(payload[key]).trim() === "") return null
  }
  const out: CertificateInput = {
    studentName: String(payload.studentName).trim(),
    institution: String(payload.institution).trim(),
    course: String(payload.course).trim(),
    issueDate: String(payload.issueDate).trim(),
    issuer: String(payload.issuer).trim(),
    grade: payload.grade ? String(payload.grade) : undefined,
    notes: payload.notes ? String(payload.notes) : undefined,
  }
  return out
}

async function hashJSON(obj: any): Promise<string> {
  const json = JSON.stringify(obj)
  if (typeof window !== "undefined" && "crypto" in window && "subtle" in window.crypto) {
    try {
      const enc = new TextEncoder().encode(json)
      const digest = await window.crypto.subtle.digest("SHA-256", enc)
      return "0x" + bufferToHex(new Uint8Array(digest))
    } catch {
      // fall through to non-crypto fallback
    }
  }
  // fallback (non-cryptographic)
  let h = 0
  for (let i = 0; i < json.length; i++) {
    h = (h << 5) - h + json.charCodeAt(i)
    h |= 0
  }
  return "0x" + (h >>> 0).toString(16).padStart(64, "0")
}

function bufferToHex(buf: Uint8Array): string {
  return Array.from(buf)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
}

function randomHex(bytes: number): string {
  const arr = new Uint8Array(bytes)
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr)
  } else {
    for (let i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256)
  }
  return bufferToHex(arr)
}
