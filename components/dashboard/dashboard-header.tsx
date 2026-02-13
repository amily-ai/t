"use client"

import { motion } from "framer-motion"
import { Search } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

const spring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
}

export function DashboardHeader() {
  return (
    <motion.header
      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay: 0.05 }}
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Good evening
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {"Here's what's happening across your workspace today."}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="glass glass-highlight flex items-center gap-2 rounded-[16px] px-4 py-2.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-40 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none sm:w-56"
            aria-label="Search"
          />
        </div>
        <div className="lg:hidden">
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  )
}
