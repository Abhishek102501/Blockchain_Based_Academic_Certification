"use client"

import { Button } from "@/components/ui/button"
import { useAccount, useConnect, useDisconnect } from "wagmi"
import { useMemo } from "react"
import { Wallet, LogOut } from "lucide-react"

export function ConnectButton() {
  const { isConnected, address } = useAccount()
  const { connectors, connect, status: connectStatus } = useConnect()
  const { disconnect } = useDisconnect()

  const primary = useMemo(() => connectors[0], [connectors])

  if (isConnected)
    return (
      <div className="flex items-center gap-2">
        <span className="hidden text-xs text-muted-foreground md:inline">
          {address?.slice(0, 6)}…{address?.slice(-4)}
        </span>
        <Button variant="outline" size="sm" onClick={() => disconnect()}>
          <LogOut className="mr-2 size-4" aria-hidden />
          Disconnect
        </Button>
      </div>
    )

  return (
    <Button
      size="sm"
      onClick={() => connect({ connector: primary })}
      disabled={!primary || connectStatus === "pending"}
    >
      <Wallet className="mr-2 size-4" aria-hidden />
      {connectStatus === "pending" ? "Connecting..." : "Connect Wallet"}
    </Button>
  )
}
