"use client"

import { Button } from "@/components/ui/button"
import { useAccount, useChainId, useConnect, useDisconnect, useSwitchChain } from "wagmi"
import { sepolia } from "viem/chains"
import { useEffect, useMemo, useState } from "react"
import { Wallet, LogOut, Loader2, TriangleAlert, X, ExternalLink } from "lucide-react"
import { isWalletConnectConfigured } from "@/components/web3/wallet-provider"
import {
  describeConnectError,
  findWalletConnect,
  hasInjectedProvider,
  metaMaskDappLink,
  METAMASK_DOWNLOAD_URL,
  pickConnector,
  truncateAddress,
} from "@/lib/wallet-utils"

export function ConnectButton() {
  const { isConnected, address } = useAccount()
  const chainId = useChainId()
  const { connectors, connect, status: connectStatus, error: connectError, reset } = useConnect()
  const { disconnect } = useDisconnect()
  const { switchChain, status: switchStatus, error: switchError } = useSwitchChain()
  const [mounted, setMounted] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)

  useEffect(() => setMounted(true), [])

  const primary = useMemo(() => pickConnector(connectors), [connectors])
  const walletConnectConnector = useMemo(() => findWalletConnect(connectors), [connectors])
  const injectedAvailable = mounted && hasInjectedProvider(window)
  const pending = connectStatus === "pending"
  const errorMessage = localError ?? (connectError ? describeConnectError(connectError) : null)

  function startConnect(connector = primary) {
    setLocalError(null)
    reset()
    if (!connector) {
      setLocalError("No wallet connector is available in this browser.")
      setShowHelp(true)
      return
    }
    // No injected wallet (typical phone browser) and no WalletConnect:
    // explain instead of letting connect() fail silently.
    if (connector.type === "injected" && !hasInjectedProvider(window)) {
      setShowHelp(true)
      return
    }
    connect(
      { connector, chainId: sepolia.id },
      {
        onError: (error) => {
          setLocalError(describeConnectError(error))
          if (/no wallet|provider/i.test(describeConnectError(error))) setShowHelp(true)
        },
        onSuccess: () => {
          setLocalError(null)
          setShowHelp(false)
        },
      },
    )
  }

  if (mounted && isConnected) {
    const wrongChain = chainId !== sepolia.id
    return (
      <div className="flex min-w-0 flex-wrap items-center justify-end gap-2">
        <span
          className="hidden max-w-36 truncate font-mono text-xs text-muted-foreground sm:inline"
          title={address}
        >
          {truncateAddress(address)}
        </span>
        {wrongChain ? (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => switchChain({ chainId: sepolia.id })}
            disabled={switchStatus === "pending"}
          >
            {switchStatus === "pending" ? (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            ) : (
              <TriangleAlert className="size-4" aria-hidden />
            )}
            Switch to Sepolia
          </Button>
        ) : null}
        <Button variant="outline" size="sm" onClick={() => disconnect()}>
          <LogOut className="size-4" aria-hidden />
          Disconnect
        </Button>
        {switchError ? (
          <p role="alert" className="w-full text-right text-xs break-words text-destructive">
            {describeConnectError(switchError)}
          </p>
        ) : null}
      </div>
    )
  }

  const dappLink = mounted ? metaMaskDappLink(window.location.host, window.location.pathname) : "#"

  return (
    <div className="relative flex min-w-0 flex-col items-end gap-1.5">
      <Button size="sm" onClick={() => startConnect()} disabled={!mounted || pending} aria-haspopup={showHelp}>
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Wallet className="size-4" aria-hidden />}
        {pending ? "Connecting…" : "Connect Wallet"}
      </Button>

      {errorMessage && !showHelp ? (
        <p role="alert" className="max-w-72 text-right text-xs break-words text-destructive">
          {errorMessage}
        </p>
      ) : null}

      {showHelp ? (
        <div
          role="alert"
          className="absolute top-full right-0 z-50 mt-2 w-[min(20rem,calc(100vw-2rem))] rounded-lg border bg-popover p-4 text-left text-popover-foreground shadow-lg"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-medium">No wallet found in this browser</p>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              aria-label="Close wallet help"
              className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-accent"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <p className="mt-1 text-sm break-words text-muted-foreground">
            {errorMessage ??
              "CertChain connects through MetaMask. On desktop, install the MetaMask extension and refresh. On your phone, open this page inside the MetaMask app browser."}
          </p>
          <div className="mt-3 grid gap-2">
            <Button asChild size="sm" className="w-full">
              <a href={dappLink}>
                Open in MetaMask app
                <ExternalLink className="size-4" aria-hidden />
              </a>
            </Button>
            <Button asChild variant="outline" size="sm" className="w-full">
              <a href={METAMASK_DOWNLOAD_URL} target="_blank" rel="noreferrer">
                Install MetaMask
                <ExternalLink className="size-4" aria-hidden />
              </a>
            </Button>
            {isWalletConnectConfigured && walletConnectConnector ? (
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => startConnect(walletConnectConnector)}
                disabled={pending}
              >
                {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
                Connect with WalletConnect
              </Button>
            ) : (
              <p className="text-xs break-words text-muted-foreground">
                WalletConnect QR connect is not enabled on this deployment yet.
              </p>
            )}
            {injectedAvailable ? (
              <Button variant="secondary" size="sm" className="w-full" onClick={() => startConnect()} disabled={pending}>
                Try connecting again
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}
