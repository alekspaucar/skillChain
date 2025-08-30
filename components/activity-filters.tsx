"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Filter } from "lucide-react"

const dateRanges = [
  { value: "today", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "all", label: "All Time" },
]

const skills = [
  "All Skills",
  "UI/UX Design",
  "Frontend Development",
  "Backend Development",
  "Mobile Development",
  "Data Science",
  "Marketing",
  "DevOps",
  "Project Management",
]

interface ActivityFiltersProps {
  dateRange: string
  onDateRangeChange: (range: string) => void
  skillFilter: string
  onSkillFilterChange: (skill: string) => void
  activityType: string
  onActivityTypeChange: (type: string) => void
}

export function ActivityFilters({
  dateRange,
  onDateRangeChange,
  skillFilter,
  onSkillFilterChange,
  activityType,
  onActivityTypeChange,
}: ActivityFiltersProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Filters:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            <Select value={dateRange} onValueChange={onDateRangeChange}>
              <SelectTrigger className="w-[140px]">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {dateRanges.map((range) => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={skillFilter} onValueChange={onSkillFilterChange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {skills.map((skill) => (
                  <SelectItem key={skill} value={skill}>
                    {skill}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex space-x-1">
              <Button
                variant={activityType === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => onActivityTypeChange("all")}
              >
                All
              </Button>
              <Button
                variant={activityType === "sent" ? "default" : "outline"}
                size="sm"
                onClick={() => onActivityTypeChange("sent")}
              >
                Sent
              </Button>
              <Button
                variant={activityType === "received" ? "default" : "outline"}
                size="sm"
                onClick={() => onActivityTypeChange("received")}
              >
                Received
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
