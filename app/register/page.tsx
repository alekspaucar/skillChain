"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { SkillSelection } from "@/components/skill-selection"
import { WalletStatus } from "@/components/wallet-status"
import { LinkIcon, ArrowLeft, ArrowRight } from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [username, setUsername] = useState("")
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [isWalletConnected, setIsWalletConnected] = useState(true) // Simulated as connected
  const [walletAddress] = useState("0x1234...5678") // Mock address

  const totalSteps = 3
  const progress = (step / totalSteps) * 100

  const handleSkillToggle = (skillId: string) => {
    setSelectedSkills((prev) => (prev.includes(skillId) ? prev.filter((id) => id !== skillId) : [...prev, skillId]))
  }

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleComplete = () => {
    // In a real app, this would save the user data
    router.push("/dashboard")
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return isWalletConnected
      case 2:
        return username.trim().length > 0
      case 3:
        return selectedSkills.length >= 2 && selectedSkills.length <= 3
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-6">
            <LinkIcon className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">SkillChain</span>
          </Link>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Step {step} of {totalSteps}
            </p>
            <Progress value={progress} className="w-full" />
          </div>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-center">
              {step === 1 && "Welcome to SkillChain!"}
              {step === 2 && "Create Your Profile"}
              {step === 3 && "Choose Your Skills"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Wallet Connection */}
            {step === 1 && (
              <div className="space-y-4">
                <WalletStatus
                  isConnected={isWalletConnected}
                  address={walletAddress}
                  onConnect={() => setIsWalletConnected(true)}
                />
                <div className="text-center text-sm text-muted-foreground">
                  <p>Connect your wallet to get started with SkillChain.</p>
                  <p className="mt-2">Your wallet will be used to receive skill tokens and build your reputation.</p>
                </div>
              </div>
            )}

            {/* Step 2: Username */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  <p>Choose a unique username that represents you in the SkillChain community.</p>
                </div>
              </div>
            )}

            {/* Step 3: Skill Selection */}
            {step === 3 && (
              <SkillSelection selectedSkills={selectedSkills} onSkillToggle={handleSkillToggle} maxSkills={3} />
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
                className="flex items-center bg-transparent"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>

              {step < totalSteps ? (
                <Button onClick={handleNext} disabled={!canProceed()} className="flex items-center">
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={handleComplete} disabled={!canProceed()} className="flex items-center">
                  Create Profile
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
