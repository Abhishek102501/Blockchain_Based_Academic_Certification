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
