import { DashboardStats } from "@/components/dashboard-stats"
import { SkillProgress } from "@/components/skill-progress"
import { RecentActivity } from "@/components/recent-activity"

export default function DashboardPage() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold">Welcome back, johndoe!</h1>
        <p className="text-muted-foreground">{currentDate}</p>
      </div>

      {/* Stats Cards */}
      <DashboardStats />

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <SkillProgress />
        <RecentActivity />
      </div>
    </div>
  )
}
