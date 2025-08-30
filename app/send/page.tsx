"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { UserSearch } from "@/components/user-search"
import { UserGrid } from "@/components/user-grid"
import { SkillSelectionStep } from "@/components/skill-selection-step"
import { SendConfirmation } from "@/components/send-confirmation"
import { ArrowLeft, ArrowRight, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function SendRecognitionPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [step, setStep] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("All Skills")
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [selectedSkill, setSelectedSkill] = useState("")
  const [tokenAmount, setTokenAmount] = useState([5])
  const [message, setMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const totalSteps = 3
  const progress = (step / totalSteps) * 100

  const handleUserSelect = (user: any) => {
    setSelectedUser(user)
    setStep(2)
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
    }
  }

  const handleSendRecognition = async () => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast({
      title: "Recognition Sent Successfully! 🎉",
      description: `${tokenAmount[0]} ${selectedSkill} tokens sent to ${selectedUser.username}`,
      duration: 5000,
    })

    setIsLoading(false)
    router.push("/dashboard")
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return selectedUser !== null
      case 2:
        return selectedSkill !== ""
      case 3:
        return tokenAmount[0] > 0
      default:
        return false
    }
  }

  const getStepTitle = () => {
    switch (step) {
      case 1:
        return "Who helped you?"
      case 2:
        return "Select Skill"
      case 3:
        return "Confirm & Send"
      default:
        return ""
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{getStepTitle()}</h1>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>
              Step {step} of {totalSteps}
            </span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="w-full transition-all duration-500 ease-out" />
        </div>
      </div>

      {/* Step Content */}
      <div className="min-h-[400px]">
        {step === 1 && (
          <div className="space-y-6">
            <UserSearch
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedFilter={selectedFilter}
              onFilterChange={setSelectedFilter}
            />
            <UserGrid searchQuery={searchQuery} selectedFilter={selectedFilter} onUserSelect={handleUserSelect} />
          </div>
        )}

        {step === 2 && selectedUser && (
          <SkillSelectionStep
            selectedUser={selectedUser}
            selectedSkill={selectedSkill}
            onSkillChange={setSelectedSkill}
          />
        )}

        {step === 3 && selectedUser && (
          <SendConfirmation
            selectedUser={selectedUser}
            selectedSkill={selectedSkill}
            tokenAmount={tokenAmount}
            onTokenAmountChange={setTokenAmount}
            message={message}
            onMessageChange={setMessage}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-6 border-t">
        <Button variant="outline" onClick={handleBack} disabled={step === 1} className="bg-transparent">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        {step < totalSteps ? (
          <Button onClick={handleNext} disabled={!canProceed()}>
            Continue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleSendRecognition} disabled={!canProceed() || isLoading}>
            {isLoading ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                Sending...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Recognition
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  )
}
