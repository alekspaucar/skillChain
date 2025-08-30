"use client"

import { CheckCircle, Wallet } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface WalletStatusProps {
  isConnected: boolean
  address?: string
  onConnect: () => void
}

export function WalletStatus({ isConnected, address, onConnect }: WalletStatusProps) {
  const truncateAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {isConnected ? (
              <CheckCircle className="h-5 w-5 text-green-500" />
            ) : (
              <Wallet className="h-5 w-5 text-muted-foreground" />
            )}
            <div>
              <p className="font-medium">{isConnected ? "Wallet Connected" : "Connect Wallet"}</p>
              {isConnected && address && <p className="text-sm text-muted-foreground">{truncateAddress(address)}</p>}
            </div>
          </div>
          {!isConnected && (
            <Button onClick={onConnect} size="sm">
              Connect
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
