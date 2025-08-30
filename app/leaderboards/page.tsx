"use client"

import { useState } from "react"
import { SkillTabs } from "@/components/skill-tabs"
import { LeaderboardTable } from "@/components/leaderboard-table"

export default function LeaderboardsPage() {
  const [activeSkill, setActiveSkill] = useState("All Skills")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Community Leaderboards</h1>
        <p className="text-muted-foreground">See who's leading in each skill category</p>
      </div>

      {/* Skill Tabs */}
      <SkillTabs activeSkill={activeSkill} onSkillChange={setActiveSkill} />

      {/* Leaderboard Table */}
      <LeaderboardTable activeSkill={activeSkill} />
    </div>
  )
}
