/**
 * Pure wallet-connection helpers (unit-testable, no wagmi/React imports).
 */

export interface ConnectorLike {
  id: string
  name: string
  type: string
}

/**
 * Pick the connector to use for "Connect Wallet".
 * Prefers an explicitly discovered MetaMask (EIP-6963 rdns `io.metamask`),
 * then any injected browser wallet, then WalletConnect.
 */
export function pickConnector<T extends ConnectorLike>(connectors: readonly T[]): T | undefined {
  return (
    connectors.find((c) => c.id === "io.metamask" || /metamask/i.test(c.name)) ??
    connectors.find((c) => c.type === "injected") ??
    connectors.find((c) => c.type === "walletConnect") ??
    connectors[0]
  )
}

export function findWalletConnect<T extends ConnectorLike>(connectors: readonly T[]): T | undefined {
  return connectors.find((c) => c.type === "walletConnect")
}

/** True when an injected EIP-1193 provider (e.g. MetaMask extension / in-app browser) exists. */
export function hasInjectedProvider(win: { ethereum?: unknown } | undefined | null): boolean {
  return Boolean(win && typeof win === "object" && "ethereum" in win && win.ethereum)
}

/** MetaMask mobile deep link that opens this site inside the MetaMask app browser. */
export function metaMaskDappLink(host: string, path = ""): string {
  const cleanHost = host.replace(/^https?:\/\//, "").replace(/\/$/, "")
  const cleanPath = path && path !== "/" ? (path.startsWith("/") ? path : `/${path}`) : ""
  return `https://metamask.app.link/dapp/${cleanHost}${cleanPath}`
}

export const METAMASK_DOWNLOAD_URL = "https://metamask.io/download/"

/** Turn a wagmi/viem connection error into a message a user can act on. Never silent. */
export function describeConnectError(error: unknown): string {
  const err = error as { name?: string; code?: number; shortMessage?: string; message?: string } | null
  const name = err?.name ?? ""
  const message = err?.shortMessage || err?.message || ""
  const code = err?.code

  if (name === "ProviderNotFoundError" || /provider not found|no provider|connector not found/i.test(message)) {
    return "No wallet was found in this browser. Install MetaMask, or open this page inside the MetaMask app browser, then try again."
  }
  if (name === "UserRejectedRequestError" || code === 4001 || /user rejected|rejected the request/i.test(message)) {
    return "Connection was rejected in your wallet. Tap Connect Wallet and approve the request in MetaMask."
  }
  if (code === -32002 || /already pending/i.test(message)) {
    return "A connection request is already open in MetaMask. Open MetaMask and approve it, then come back."
  }
  if (/chain.*(not|unsupported|mismatch)|switch.*chain|unrecognized chain/i.test(message)) {
    return "Your wallet is on the wrong network. Approve switching to Ethereum Sepolia in MetaMask, then try again."
  }
  if (/walletconnect|project.?id/i.test(message)) {
    return "WalletConnect is not configured for this deployment. Use MetaMask in this browser instead."
  }
  if (message) return `Could not connect: ${message}`
  return "Could not connect. Make sure MetaMask is unlocked, then try again."
}

export function truncateAddress(address?: string | null): string {
  if (!address) return ""
  return address.length > 13 ? `${address.slice(0, 6)}…${address.slice(-4)}` : address
}
