"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import { Search } from "lucide-react"

const mockUsers = [
  {
    id: "1",
    username: "sarah_chen",
    avatar: "/placeholder.svg?height=48&width=48",
    skills: ["UI/UX Design", "Frontend Development"],
    rating: 4.8,
    level: "Expert",
  },
  {
    id: "2",
    username: "mike_rodriguez",
    avatar: "/placeholder.svg?height=48&width=48",
    skills: ["Backend Development", "DevOps"],
    rating: 4.6,
    level: "Expert",
  },
  {
    id: "3",
    username: "ana_kim",
    avatar: "/placeholder.svg?height=48&width=48",
    skills: ["Mobile Development", "UI/UX Design"],
    rating: 4.5,
    level: "Intermediate",
  },
  {
    id: "4",
    username: "juan_martinez",
    avatar: "/placeholder.svg?height=48&width=48",
    skills: ["Data Science", "Backend Development"],
    rating: 4.7,
    level: "Expert",
  },
  {
    id: "5",
    username: "lisa_wang",
    avatar: "/placeholder.svg?height=48&width=48",
    skills: ["Marketing", "Project Management"],
    rating: 4.4,
    level: "Intermediate",
  },
  {
    id: "6",
    username: "david_brown",
    avatar: "/placeholder.svg?height=48&width=48",
    skills: ["Frontend Development", "Mobile Development"],
    rating: 4.3,
    level: "Intermediate",
  },
]

interface UserGridProps {
  searchQuery: string
  selectedFilter: string
  onUserSelect: (user: any) => void
}

export function UserGrid({ searchQuery, selectedFilter, onUserSelect }: UserGridProps) {
  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch = user.username.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = selectedFilter === "All Skills" || user.skills.some((skill) => skill === selectedFilter)
    return matchesSearch && matchesFilter
  })

  if (filteredUsers.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
          <Search className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium mb-2">No users found</h3>
        <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {filteredUsers.map((user, index) => (
        <Card
          key={user.id}
          className="hover:shadow-md transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <CardContent className="p-4">
            <div className="flex items-center space-x-3 mb-3">
              <Avatar className="h-12 w-12 group-hover:scale-105 transition-transform duration-200">
                <AvatarImage src={user.avatar || "/placeholder.svg"} />
                <AvatarFallback>
                  {user.username
                    .split("_")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{user.username}</p>
                <div className="flex items-center space-x-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-muted-foreground">{user.rating}</span>
                  <Badge variant="outline" className="text-xs">
                    {user.level}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <p className="text-xs text-muted-foreground">Top Skills:</p>
              <div className="flex flex-wrap gap-1">
                {user.skills.slice(0, 2).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <Button
              onClick={() => onUserSelect(user)}
              className="w-full hover:scale-105 transition-transform duration-200"
              size="sm"
            >
              Select
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
