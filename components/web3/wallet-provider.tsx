"use client"

import { WagmiProvider, createConfig, http } from "wagmi"
import { sepolia } from "viem/chains"
import { injected } from "wagmi/connectors"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import type { ReactNode } from "react"

// Singletons at module scope to avoid recreating during render
const queryClient = new QueryClient()

const config = createConfig({
  // Enable SSR-aware behavior for Next.js environments
  ssr: true,
  // Keep the chain list minimal to reduce connector churn
  chains: [sepolia],
  connectors: [injected({ shimDisconnect: true })],
  transports: {
    [sepolia.id]: http(process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL || undefined),
  },
})

export function WalletProvider({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  )
}
