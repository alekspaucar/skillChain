import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const recognitions = [
  {
    sender: "Sarah Chen",
    skill: "UI/UX Design",
    tokens: 5,
    message: "Amazing work on the dashboard redesign!",
    time: "2 hours ago",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    sender: "Mike Rodriguez",
    skill: "Frontend Development",
    tokens: 3,
    message: "Clean code and great implementation.",
    time: "1 day ago",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    sender: "Ana Kim",
    skill: "Mobile Development",
    tokens: 4,
    message: "Excellent mobile optimization work!",
    time: "3 days ago",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    sender: "Juan Martinez",
    skill: "UI/UX Design",
    tokens: 2,
    message: "",
    time: "1 week ago",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

export function ProfileRecognition() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Recognition Received</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recognitions.map((recognition, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-muted/30">
            <Avatar className="h-10 w-10">
              <AvatarImage src={recognition.avatar || "/placeholder.svg"} />
              <AvatarFallback>
                {recognition.sender
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-medium">{recognition.sender}</span>
                <span className="text-sm text-muted-foreground">recognized your</span>
                <Badge variant="secondary">{recognition.skill}</Badge>
                <span className="text-sm text-muted-foreground">with</span>
                <Badge variant="default">{recognition.tokens} tokens</Badge>
              </div>
              {recognition.message && <p className="text-sm text-muted-foreground mb-2">"{recognition.message}"</p>}
              <p className="text-xs text-muted-foreground">{recognition.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
