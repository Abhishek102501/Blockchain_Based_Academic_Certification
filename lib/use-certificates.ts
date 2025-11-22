"use client"

import useSWR from "swr"
import { getLocalCerts, type LocalCert } from "./local-index"

const KEY = "local_certs"

export function useCertificates() {
  const swr = useSWR<LocalCert[]>(KEY, fetcher, { revalidateOnFocus: true })
  if (typeof window !== "undefined") {
    window.addEventListener("storage", (e) => {
      if (e.key === "certs.local.v1") swr.mutate()
    })
  }
  return swr
}

async function fetcher(): Promise<LocalCert[]> {
  return getLocalCerts()
}
