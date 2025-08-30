import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

const skills = [
  {
    name: "UI/UX Design",
    points: 67,
    level: "Expert",
    progress: 67,
    color: "bg-primary",
  },
  {
    name: "Frontend Development",
    points: 45,
    level: "Intermediate",
    progress: 45,
    color: "bg-accent",
  },
  {
    name: "Mobile Development",
    points: 23,
    level: "Beginner",
    progress: 23,
    color: "bg-muted-foreground",
  },
]

export function SkillProgress() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Skill Rankings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {skills.map((skill, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="font-medium">{skill.name}</span>
                <Badge
                  variant={
                    skill.level === "Expert" ? "default" : skill.level === "Intermediate" ? "secondary" : "outline"
                  }
                >
                  {skill.level}
                </Badge>
              </div>
              <span className="text-sm font-medium">{skill.points} pts</span>
            </div>
            <Progress value={skill.progress} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
