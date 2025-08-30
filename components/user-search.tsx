"use client"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search } from "lucide-react"

const skillFilters = [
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

interface UserSearchProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedFilter: string
  onFilterChange: (filter: string) => void
}

export function UserSearch({ searchQuery, onSearchChange, selectedFilter, onFilterChange }: UserSearchProps) {
  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search by username..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {skillFilters.map((filter) => (
          <Badge
            key={filter}
            variant={selectedFilter === filter ? "default" : "secondary"}
            className="cursor-pointer"
            onClick={() => onFilterChange(filter)}
          >
            {filter}
          </Badge>
        ))}
      </div>
    </div>
  )
}
