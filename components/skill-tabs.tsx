"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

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

interface SkillTabsProps {
  activeSkill: string
  onSkillChange: (skill: string) => void
}

export function SkillTabs({ activeSkill, onSkillChange }: SkillTabsProps) {
  return (
    <ScrollArea className="w-full whitespace-nowrap">
      <Tabs value={activeSkill} onValueChange={onSkillChange} className="w-full">
        <TabsList className="inline-flex h-10 items-center justify-start rounded-md bg-muted p-1 text-muted-foreground">
          {skills.map((skill) => (
            <TabsTrigger
              key={skill}
              value={skill}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
            >
              {skill}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
