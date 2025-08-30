"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Palette, Code, Smartphone } from "lucide-react"

const userSkills = [
  {
    id: "ui-ux",
    name: "UI/UX Design",
    icon: Palette,
    points: 89,
    level: "Expert",
    recognitionsThisWeek: 12,
  },
  {
    id: "frontend",
    name: "Frontend Development",
    icon: Code,
    points: 67,
    level: "Expert",
    recognitionsThisWeek: 8,
  },
  {
    id: "mobile",
    name: "Mobile Development",
    icon: Smartphone,
    points: 34,
    level: "Intermediate",
    recognitionsThisWeek: 3,
  },
]

interface SkillSelectionStepProps {
  selectedUser: any
  selectedSkill: string
  onSkillChange: (skillId: string) => void
}

export function SkillSelectionStep({ selectedUser, selectedSkill, onSkillChange }: SkillSelectionStepProps) {
  return (
    <div className="space-y-6">
      {/* Selected User Header */}
      <Card>
        <CardContent className="p-4">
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
              <h3 className="font-medium">{selectedUser.username}</h3>
              <p className="text-sm text-muted-foreground">
                Select which skill {selectedUser.username} helped you with
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Available Skills</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={selectedSkill} onValueChange={onSkillChange} className="space-y-4">
            {userSkills.map((skill) => (
              <div key={skill.id} className="flex items-center space-x-3">
                <RadioGroupItem value={skill.id} id={skill.id} />
                <Label htmlFor={skill.id} className="flex-1 cursor-pointer">
                  <Card className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <skill.icon className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">{skill.name}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="secondary">{skill.level}</Badge>
                            <span className="text-sm text-muted-foreground">{skill.points} points</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Recognition received:</p>
                        <p className="text-sm font-medium">{skill.recognitionsThisWeek} times this week</p>
                      </div>
                    </div>
                  </Card>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>
    </div>
  )
}
