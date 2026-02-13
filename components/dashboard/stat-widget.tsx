"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/glass-card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface StatWidgetProps {
  title: string
  value: string
  change: string
  changeType: "positive" | "negative" | "neutral"
  icon: LucideIcon
  index: number
}

export function StatWidget({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  index,
}: StatWidgetProps) {
  return (
    <GlassCard
      radius="lg"
      className="p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
        delay: index * 0.08,
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-muted-foreground">
            {title}
          </span>
          <motion.span
            className="text-2xl font-bold tracking-tight text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.08 + 0.2 }}
          >
            {value}
          </motion.span>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        <span
          className={cn(
            "text-xs font-semibold",
            changeType === "positive" && "text-emerald-500",
            changeType === "negative" && "text-red-400",
            changeType === "neutral" && "text-muted-foreground"
          )}
        >
          {change}
        </span>
        <span className="text-xs text-muted-foreground">vs last period</span>
      </div>
    </GlassCard>
  )
}
