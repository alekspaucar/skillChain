"use client"

import { useState } from "react"
import { ActivityFilters } from "@/components/activity-filters"
import { ActivityFeed } from "@/components/activity-feed"

export default function ActivityHistoryPage() {
  const [dateRange, setDateRange] = useState("month")
  const [skillFilter, setSkillFilter] = useState("All Skills")
  const [activityType, setActivityType] = useState("all")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Activity History</h1>
        <p className="text-muted-foreground">Track all your recognition activities and transactions</p>
      </div>

      {/* Filters */}
      <ActivityFilters
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        skillFilter={skillFilter}
        onSkillFilterChange={setSkillFilter}
        activityType={activityType}
        onActivityTypeChange={setActivityType}
      />

      {/* Activity Feed */}
      <ActivityFeed dateRange={dateRange} skillFilter={skillFilter} activityType={activityType} />
    </div>
  )
}
