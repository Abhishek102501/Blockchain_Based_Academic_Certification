export type CertificateInput = {
  studentName: string
  institution: string
  course: string
  issueDate: string // YYYY-MM-DD
  grade?: string
  issuer: string
  notes?: string
}

export type CertificateRecord = CertificateInput & {
  id: string
  contentHash: string
  txHash: string
  blockNumber: number
  timestamp: number
}
