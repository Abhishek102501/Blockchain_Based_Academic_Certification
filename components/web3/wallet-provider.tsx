"use client"

import { WagmiProvider, createConfig, http } from "wagmi"
import { sepolia } from "viem/chains"
import { injected, walletConnect } from "wagmi/connectors"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import type { ReactNode } from "react"

/**
 * WalletConnect is optional: it only activates when a real project ID is
 * provided via NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID (free at
 * https://cloud.reown.com). Without it, connection uses the injected
 * wallet (MetaMask extension on desktop, MetaMask in-app browser on
 * mobile) and the UI explains that instead of failing silently.
 * No project ID is ever hardcoded or invented.
 */
export const walletConnectProjectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID?.trim() || undefined
export const isWalletConnectConfigured = Boolean(walletConnectProjectId)

// Singletons at module scope to avoid recreating during render
const queryClient = new QueryClient()

const config = createConfig({
  // Enable SSR-aware behavior for Next.js environments
  ssr: true,
  // Discover EIP-6963 wallets (MetaMask etc.) announced by the browser
  multiInjectedProviderDiscovery: true,
  // Keep the chain list minimal to reduce connector churn
  chains: [sepolia],
  connectors: [
    injected({ shimDisconnect: true }),
    ...(walletConnectProjectId
      ? [
          walletConnect({
            projectId: walletConnectProjectId,
            showQrModal: true,
            metadata: {
              name: "CertChain",
              description: "Issue, manage, and verify academic certificates on Ethereum Sepolia.",
              url: "https://certchain-mjjo.onrender.com",
              icons: ["https://certchain-mjjo.onrender.com/icon.svg"],
            },
          }),
        ]
      : []),
  ],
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
