"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, ArrowUpRight, ArrowDownLeft, ExternalLink } from "lucide-react"
import { useState } from "react"

const mockActivities = [
  {
    id: "1",
    type: "received",
    user: "Sarah Chen",
    avatar: "/placeholder.svg?height=40&width=40",
    skill: "UI/UX Design",
    tokens: 5,
    message: "Amazing work on the dashboard redesign! The user flow is so much better now.",
    timestamp: "2 hours ago",
    txHash: "0x1234...abcd",
  },
  {
    id: "2",
    type: "sent",
    user: "Mike Rodriguez",
    avatar: "/placeholder.svg?height=40&width=40",
    skill: "Backend Development",
    tokens: 3,
    message: "Thanks for helping me debug that API issue!",
    timestamp: "5 hours ago",
    txHash: "0x5678...efgh",
  },
  {
    id: "3",
    type: "received",
    user: "Ana Kim",
    avatar: "/placeholder.svg?height=40&width=40",
    skill: "Mobile Development",
    tokens: 4,
    message: "",
    timestamp: "1 day ago",
    txHash: "0x9abc...ijkl",
  },
  {
    id: "4",
    type: "sent",
    user: "Juan Martinez",
    avatar: "/placeholder.svg?height=40&width=40",
    skill: "Data Science",
    tokens: 2,
    message: "Great insights on the analytics dashboard!",
    timestamp: "2 days ago",
    txHash: "0xdef0...mnop",
  },
  {
    id: "5",
    type: "received",
    user: "Lisa Wang",
    avatar: "/placeholder.svg?height=40&width=40",
    skill: "Marketing",
    tokens: 6,
    message: "Excellent campaign strategy and execution!",
    timestamp: "3 days ago",
    txHash: "0x1357...qrst",
  },
]

interface ActivityFeedProps {
  dateRange: string
  skillFilter: string
  activityType: string
}

export function ActivityFeed({ dateRange, skillFilter, activityType }: ActivityFeedProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const filteredActivities = mockActivities.filter((activity) => {
    const matchesType = activityType === "all" || activity.type === activityType
    const matchesSkill = skillFilter === "All Skills" || activity.skill === skillFilter
    return matchesType && matchesSkill
  })

  const toggleExpanded = (id: string) => {
    setExpandedItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  if (filteredActivities.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <div className="space-y-2">
            <h3 className="text-lg font-medium">No activities found</h3>
            <p className="text-muted-foreground">Try adjusting your filters to see more activities</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {filteredActivities.map((activity) => (
        <Card key={activity.id}>
          <CardContent className="p-4">
            <div className="flex items-start space-x-4">
              {/* Activity Type Icon */}
              <div className="flex-shrink-0 mt-1">
                {activity.type === "sent" ? (
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <ArrowUpRight className="h-4 w-4 text-blue-600" />
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <ArrowDownLeft className="h-4 w-4 text-green-600" />
                  </div>
                )}
              </div>

              {/* User Avatar */}
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src={activity.avatar || "/placeholder.svg"} />
                <AvatarFallback>
                  {activity.user
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              {/* Activity Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <p className="text-sm">
                    {activity.type === "sent" ? (
                      <>
                        You sent <span className="font-medium">{activity.tokens} tokens</span> to{" "}
                        <span className="font-medium">{activity.user}</span>
                      </>
                    ) : (
                      <>
                        <span className="font-medium">{activity.user}</span> recognized your{" "}
                        <Badge variant="secondary">{activity.skill}</Badge> skills with{" "}
                        <span className="font-medium">{activity.tokens} tokens</span>
                      </>
                    )}
                  </p>
                </div>

                {activity.message && <p className="text-sm text-muted-foreground mb-2">"{activity.message}"</p>}

                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">{activity.timestamp}</p>

                  <Collapsible>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="sm" onClick={() => toggleExpanded(activity.id)} className="text-xs">
                        Transaction Details
                        <ChevronDown
                          className={`ml-1 h-3 w-3 transition-transform ${
                            expandedItems.includes(activity.id) ? "rotate-180" : ""
                          }`}
                        />
                      </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-2 p-3 bg-muted/30 rounded-md">
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span>Transaction Hash:</span>
                          <div className="flex items-center space-x-1">
                            <span className="font-mono">{activity.txHash}</span>
                            <Button variant="ghost" size="sm" className="h-4 w-4 p-0">
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span>Skill:</span>
                          <Badge variant="outline" className="text-xs">
                            {activity.skill}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Amount:</span>
                          <span>{activity.tokens} tokens</span>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Load More Button */}
      <div className="text-center">
        <Button variant="outline" className="bg-transparent">
          Load More Activities
        </Button>
        <p className="text-sm text-muted-foreground mt-2">{filteredActivities.length} total activities</p>
      </div>
    </div>
  )
}
