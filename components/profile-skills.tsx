import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, Palette, Code, Smartphone } from "lucide-react"

const skills = [
  {
    name: "UI/UX Design",
    icon: Palette,
    points: 67,
    level: "Expert",
    progress: 67,
    tokensThisMonth: 12,
  },
  {
    name: "Frontend Development",
    icon: Code,
    points: 45,
    level: "Intermediate",
    progress: 45,
    tokensThisMonth: 8,
  },
  {
    name: "Mobile Development",
    icon: Smartphone,
    points: 23,
    level: "Beginner",
    progress: 23,
    tokensThisMonth: 3,
  },
]

export function ProfileSkills() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Skills & Reputation</h2>
        <Button variant="outline" className="bg-transparent">
          <Plus className="mr-2 h-4 w-4" />
          Add New Skill
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => (
          <Card key={index}>
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <skill.icon className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">{skill.name}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{skill.points}</div>
                <Badge
                  variant={
                    skill.level === "Expert" ? "default" : skill.level === "Intermediate" ? "secondary" : "outline"
                  }
                >
                  {skill.level}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress to next level</span>
                  <span>{skill.progress}%</span>
                </div>
                <Progress value={skill.progress} className="h-2" />
              </div>

              <div className="text-center text-sm text-muted-foreground">
                {skill.tokensThisMonth} tokens received this month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
