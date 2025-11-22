import { keccak256, stringToHex } from "viem"

export type CanonicalCertificate = {
  studentName: string
  institution: string
  course: string
  issueDate: string
  grade?: string
  issuer: string
  notes?: string
}

export function canonicalizeCert(input: CanonicalCertificate) {
  // stable ordering for deterministic hash
  const canon = {
    studentName: input.studentName.trim(),
    institution: input.institution.trim(),
    course: input.course.trim(),
    issueDate: input.issueDate.trim(),
    issuer: input.issuer.trim(),
    grade: input.grade?.trim() || undefined,
    notes: input.notes?.trim() || undefined,
  }
  return JSON.stringify(canon)
}

export async function hashCertificate(input: CanonicalCertificate) {
  const canon = canonicalizeCert(input)
  return keccak256(stringToHex(canon))
}

export function encodeOnChainData(hashHex: `0x${string}`) {
  // Prefix "CERT" (0x43455254) for recognizable payloads
  const envelope = JSON.stringify({ v: "cert.v1", h: hashHex })
  const body = stringToHex(envelope).slice(2)
  return ("0x43455254" + body) as `0x${string}`
}

export function tryDecodeOnChainData(inputData?: `0x${string}`) {
  if (!inputData?.startsWith("0x43455254")) return null
  const hex = ("0x" + inputData.slice("0x43455254".length)) as `0x${string}`
  try {
    const str = hexToString(hex)
    const obj = JSON.parse(str) as { v: string; h: `0x${string}` }
    if (obj?.v === "cert.v1" && obj?.h?.startsWith("0x")) return obj
  } catch {
    // ignore
  }
  return null
}

function hexToString(hex: `0x${string}`) {
  const clean = hex.slice(2)
  const bytes = clean.match(/.{1,2}/g)?.map((b) => Number.parseInt(b, 16)) ?? []
  return String.fromCharCode(...bytes)
}
