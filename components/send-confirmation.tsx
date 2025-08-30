"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

const skillNames: { [key: string]: string } = {
  "ui-ux": "UI/UX Design",
  frontend: "Frontend Development",
  mobile: "Mobile Development",
}

interface SendConfirmationProps {
  selectedUser: any
  selectedSkill: string
  tokenAmount: number[]
  onTokenAmountChange: (value: number[]) => void
  message: string
  onMessageChange: (message: string) => void
}

export function SendConfirmation({
  selectedUser,
  selectedSkill,
  tokenAmount,
  onTokenAmountChange,
  message,
  onMessageChange,
}: SendConfirmationProps) {
  const skillName = skillNames[selectedSkill] || selectedSkill
  const estimatedGasFee = "0.0023 ETH"
  const currentBalance = "150 tokens"

  return (
    <div className="space-y-6">
      {/* Recognition Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Recognition Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={selectedUser.avatar || "/placeholder.svg"} />
              <AvatarFallback>
                {selectedUser.username
                  .split("_")
                  .map((n: string) => n[0])
                  .join("")
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{selectedUser.username}</p>
              <Badge variant="secondary">{skillName}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Token Amount */}
      <Card>
        <CardHeader>
          <CardTitle>Token Amount</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Amount to send</Label>
              <span className="text-lg font-bold text-primary">
                {tokenAmount[0]} {skillName} Tokens
              </span>
            </div>
            <Slider
              value={tokenAmount}
              onValueChange={onTokenAmountChange}
              max={10}
              min={1}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>1 token</span>
              <span>10 tokens</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Optional Message */}
      <Card>
        <CardHeader>
          <CardTitle>Message (Optional)</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Tell them why you're grateful (optional)"
            value={message}
            onChange={(e) => onMessageChange(e.target.value)}
            className="min-h-[100px]"
          />
          <p className="text-sm text-muted-foreground mt-2">{message.length}/200</p>
        </CardContent>
      </Card>

      {/* Transaction Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction Preview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span>Sending:</span>
            <span className="font-medium">
              {tokenAmount[0]} {skillName} tokens to {selectedUser.username}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Estimated Gas Fee:</span>
            <span className="font-medium">{estimatedGasFee}</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span>Your Current Balance:</span>
            <span className="font-medium">{currentBalance}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
