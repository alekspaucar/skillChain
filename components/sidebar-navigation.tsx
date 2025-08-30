"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Home, User, Trophy, Send, History, LinkIcon, Plus } from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "My Profile", href: "/profile", icon: User },
  { name: "Leaderboards", href: "/leaderboards", icon: Trophy },
  { name: "Send Recognition", href: "/send", icon: Send },
  { name: "Activity History", href: "/activity", icon: History },
]

export function SidebarNavigation() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-sidebar border-r">
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <LinkIcon className="h-6 w-6 text-sidebar-primary" />
          <span className="text-xl font-bold text-sidebar-foreground">SkillChain</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground hover:translate-x-1",
              )}
            >
              <item.icon
                className={cn("mr-3 h-5 w-5 transition-transform duration-200", !isActive && "group-hover:scale-110")}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* User Card */}
      <div className="p-4 border-t">
        <div className="flex items-center space-x-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src="/placeholder.svg?height=40&width=40" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">johndoe</p>
            <Badge variant="secondary" className="text-xs">
              Expert Level
            </Badge>
          </div>
        </div>
      </div>

      {/* Quick Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link href="/send">
          <Button
            size="icon"
            className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
          >
            <Plus className="h-6 w-6" />
          </Button>
        </Link>
      </div>
    </div>
  )
}
