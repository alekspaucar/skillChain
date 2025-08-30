import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Medal, Star } from "lucide-react"

const stats = [
  {
    title: "Total Tokens Received",
    value: "247",
    change: "+12%",
    icon: TrendingUp,
  },
  {
    title: "Your Rank",
    value: "#12",
    subtitle: "Overall",
    icon: Medal,
  },
  {
    title: "Skills Mastered",
    value: "3",
    subtitle: "Skills",
    icon: Star,
  },
]

export function DashboardStats() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="hover:shadow-md transition-all duration-300 hover:-translate-y-1"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors duration-200" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            {stat.change && <p className="text-xs text-green-600 font-medium">{stat.change} from last month</p>}
            {stat.subtitle && <p className="text-xs text-muted-foreground">{stat.subtitle}</p>}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
