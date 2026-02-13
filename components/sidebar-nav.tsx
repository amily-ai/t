"use client"

import { motion } from "framer-motion"
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  BarChart3,
  Settings,
  Bell,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

interface SidebarNavProps {
  activeItem: string
  onItemClick: (id: string) => void
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "team", label: "Team", icon: Users },
  { id: "notifications", label: "Alerts", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
]

const spring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
}

export function SidebarNav({ activeItem, onItemClick }: SidebarNavProps) {
  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ ...spring, delay: 0.1 }}
      className="glass glass-highlight fixed left-4 top-4 z-40 hidden h-[calc(100vh-2rem)] w-[72px] flex-col items-center rounded-[32px] py-6 lg:flex"
    >
      <motion.div
        className="mb-8 flex h-10 w-10 items-center justify-center rounded-[14px] bg-primary text-primary-foreground"
        whileHover={{ scale: 1.1, rotate: 10 }}
        transition={spring}
      >
        <Sparkles className="h-5 w-5" />
      </motion.div>

      <nav className="scroll-mask-y flex flex-1 flex-col items-center gap-1 overflow-y-auto py-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeItem === item.id
          return (
            <motion.button
              key={item.id}
              onClick={() => onItemClick(item.id)}
              className={cn(
                "group relative flex h-11 w-11 items-center justify-center rounded-[14px] transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              transition={spring}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-[14px] bg-primary/10 dark:bg-primary/15"
                  transition={spring}
                />
              )}
              <Icon className="relative z-10 h-5 w-5" />
              <span className="sr-only">{item.label}</span>

              <div className="pointer-events-none absolute left-full ml-3 rounded-[10px] bg-foreground/90 px-2.5 py-1 text-xs font-medium text-background opacity-0 transition-opacity group-hover:opacity-100">
                {item.label}
              </div>
            </motion.button>
          )
        })}
      </nav>

      <div className="mt-4">
        <ThemeToggle />
      </div>
    </motion.aside>
  )
}
