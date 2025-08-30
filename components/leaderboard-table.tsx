"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus, Medal, Award, Trophy } from "lucide-react"

const mockLeaderboardData = {
  "All Skills": [
    {
      rank: 1,
      username: "sarah_chen",
      avatar: "/placeholder.svg?height=32&width=32",
      points: 342,
      level: "Expert",
      recognitions: 28,
      trend: "up",
    },
    {
      rank: 2,
      username: "mike_rodriguez",
      avatar: "/placeholder.svg?height=32&width=32",
      points: 298,
      level: "Expert",
      recognitions: 24,
      trend: "up",
    },
    {
      rank: 3,
      username: "ana_kim",
      avatar: "/placeholder.svg?height=32&width=32",
      points: 276,
      level: "Expert",
      recognitions: 22,
      trend: "down",
    },
    {
      rank: 4,
      username: "juan_martinez",
      avatar: "/placeholder.svg?height=32&width=32",
      points: 234,
      level: "Expert",
      recognitions: 19,
      trend: "same",
    },
    {
      rank: 5,
      username: "lisa_wang",
      avatar: "/placeholder.svg?height=32&width=32",
      points: 198,
      level: "Intermediate",
      recognitions: 16,
      trend: "up",
    },
    {
      rank: 12,
      username: "johndoe",
      avatar: "/placeholder.svg?height=32&width=32",
      points: 135,
      level: "Intermediate",
      recognitions: 11,
      trend: "up",
      isCurrentUser: true,
    },
  ],
  "UI/UX Design": [
    {
      rank: 1,
      username: "sarah_chen",
      avatar: "/placeholder.svg?height=32&width=32",
      points: 89,
      level: "Expert",
      recognitions: 12,
      trend: "up",
    },
    {
      rank: 2,
      username: "ana_kim",
      avatar: "/placeholder.svg?height=32&width=32",
      points: 76,
      level: "Expert",
      recognitions: 10,
      trend: "same",
    },
    {
      rank: 3,
      username: "johndoe",
      avatar: "/placeholder.svg?height=32&width=32",
      points: 67,
      level: "Expert",
      recognitions: 8,
      trend: "up",
      isCurrentUser: true,
    },
  ],
}

interface LeaderboardTableProps {
  activeSkill: string
}

export function LeaderboardTable({ activeSkill }: LeaderboardTableProps) {
  const data = mockLeaderboardData[activeSkill as keyof typeof mockLeaderboardData] || mockLeaderboardData["All Skills"]
  const currentUserEntry = data.find((entry) => entry.isCurrentUser)

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-lg font-bold">#{rank}</span>
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />
    }
  }

  return (
    <div className="space-y-4">
      {/* Current User Position */}
      {currentUserEntry && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Your Position</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-8 h-8">{getRankIcon(currentUserEntry.rank)}</div>
                <Avatar className="h-8 w-8">
                  <AvatarImage src={currentUserEntry.avatar || "/placeholder.svg"} />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{currentUserEntry.username}</p>
                  <Badge variant="secondary">{currentUserEntry.level}</Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold">{currentUserEntry.points} pts</p>
                <div className="flex items-center space-x-1">
                  {getTrendIcon(currentUserEntry.trend)}
                  <span className="text-sm text-muted-foreground">{currentUserEntry.recognitions} this month</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Leaderboard Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Rank</TableHead>
              <TableHead>User</TableHead>
              <TableHead className="text-right">Points</TableHead>
              <TableHead className="text-right">Level</TableHead>
              <TableHead className="text-right">Recognition</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.slice(0, 10).map((entry) => (
              <TableRow key={entry.username} className={entry.isCurrentUser ? "bg-primary/5 border-primary/20" : ""}>
                <TableCell>
                  <div className="flex items-center justify-center w-8 h-8">{getRankIcon(entry.rank)}</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={entry.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {entry.username
                          .split("_")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{entry.username}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end space-x-1">
                    <span className="font-bold">{entry.points}</span>
                    {getTrendIcon(entry.trend)}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant={
                      entry.level === "Expert" ? "default" : entry.level === "Intermediate" ? "secondary" : "outline"
                    }
                  >
                    {entry.level}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-sm text-muted-foreground">{entry.recognitions} this month</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
