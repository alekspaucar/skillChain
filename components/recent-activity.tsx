import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const activities = [
  {
    user: "Juan",
    action: "sent you 5 Backend tokens",
    time: "2 hours ago",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    user: "Sarah",
    action: "recognized your UI/UX skills with 3 tokens",
    time: "5 hours ago",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    user: "Mike",
    action: "sent you 2 Frontend tokens",
    time: "1 day ago",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    user: "Ana",
    action: "recognized your Mobile skills with 4 tokens",
    time: "2 days ago",
    avatar: "/placeholder.svg?height=32&width=32",
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Recognition</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={activity.avatar || "/placeholder.svg"} />
              <AvatarFallback>{activity.user[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm">
                <span className="font-medium">{activity.user}</span> {activity.action}
              </p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
