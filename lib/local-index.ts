export type LocalCert = {
  createdAt: number
  txHash: `0x${string}`
  contentHash?: `0x${string}`
  blockNumber?: number
  studentName: string
  institution: string
  course: string
  issueDate: string
  grade?: string
  issuer: string
}

const KEY = "certs.local.v1"

export function addLocalCert(entry: LocalCert) {
  const list = getLocalCerts()
  list.unshift(entry)
  if (typeof window !== "undefined") {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 200)))
  }
}

export function getLocalCerts(): LocalCert[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    return JSON.parse(raw) as LocalCert[]
  } catch {
    return []
  }
}
