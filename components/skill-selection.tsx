"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Palette, Code, Server, Smartphone, BarChart3, Megaphone, Settings, ClipboardList } from "lucide-react"

const skills = [
  { id: "ui-ux", name: "UI/UX Design", icon: Palette },
  { id: "frontend", name: "Frontend Development", icon: Code },
  { id: "backend", name: "Backend Development", icon: Server },
  { id: "mobile", name: "Mobile Development", icon: Smartphone },
  { id: "data-science", name: "Data Science", icon: BarChart3 },
  { id: "marketing", name: "Marketing", icon: Megaphone },
  { id: "devops", name: "DevOps", icon: Settings },
  { id: "project-management", name: "Project Management", icon: ClipboardList },
]

interface SkillSelectionProps {
  selectedSkills: string[]
  onSkillToggle: (skillId: string) => void
  maxSkills?: number
}

export function SkillSelection({ selectedSkills, onSkillToggle, maxSkills = 3 }: SkillSelectionProps) {
  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Select Your Main Skills</h3>
        <p className="text-sm text-muted-foreground">Choose {maxSkills} skills that best represent your expertise</p>
        <Badge variant="secondary" className="mt-2">
          {selectedSkills.length}/{maxSkills} selected
        </Badge>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {skills.map((skill) => {
          const isSelected = selectedSkills.includes(skill.id)
          const isDisabled = !isSelected && selectedSkills.length >= maxSkills

          return (
            <Card
              key={skill.id}
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                isSelected && "ring-2 ring-primary bg-primary/5",
                isDisabled && "opacity-50 cursor-not-allowed",
              )}
              onClick={() => !isDisabled && onSkillToggle(skill.id)}
            >
              <CardContent className="p-4 text-center">
                <skill.icon
                  className={cn("h-8 w-8 mx-auto mb-2", isSelected ? "text-primary" : "text-muted-foreground")}
                />
                <p className="text-sm font-medium">{skill.name}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
