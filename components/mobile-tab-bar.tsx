"use client"

import { motion } from "framer-motion"
import {
  LayoutDashboard,
  FolderKanban,
  BarChart3,
  Users,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface MobileTabBarProps {
  activeItem: string
  onItemClick: (id: string) => void
}

const tabItems = [
  { id: "dashboard", label: "Home", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "team", label: "Team", icon: Users },
  { id: "settings", label: "Settings", icon: Settings },
]

const spring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
}

export function MobileTabBar({ activeItem, onItemClick }: MobileTabBarProps) {
  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ...spring, delay: 0.3 }}
      className="glass glass-highlight fixed bottom-4 left-4 right-4 z-50 flex items-center justify-around rounded-[28px] px-2 py-2 lg:hidden"
      role="tablist"
      aria-label="Main navigation"
    >
      {tabItems.map((item) => {
        const Icon = item.icon
        const isActive = activeItem === item.id
        return (
          <motion.button
            key={item.id}
            onClick={() => onItemClick(item.id)}
            className={cn(
              "relative flex flex-col items-center gap-0.5 rounded-[18px] px-3 py-2 text-xs transition-colors",
              isActive
                ? "text-primary"
                : "text-muted-foreground"
            )}
            whileTap={{ scale: 0.9 }}
            transition={spring}
            role="tab"
            aria-selected={isActive}
            aria-label={item.label}
          >
            {isActive && (
              <motion.div
                layoutId="tab-active"
                className="absolute inset-0 rounded-[18px] bg-primary/10 dark:bg-primary/15"
                transition={spring}
              />
            )}
            <Icon className="relative z-10 h-5 w-5" />
            <span className="relative z-10 font-medium">{item.label}</span>
          </motion.button>
        )
      })}
    </motion.nav>
  )
}
