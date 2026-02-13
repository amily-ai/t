"use client"

import { motion, AnimatePresence } from "framer-motion"
import { GlassCard } from "@/components/glass-card"
import {
  ChevronRight,
  X,
  Clock,
  CheckCircle2,
  AlertCircle,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"

export interface ActivityItem {
  id: string
  title: string
  description: string
  status: "completed" | "in-progress" | "warning" | "new"
  time: string
  detail: string
  assignee: string
  priority: "high" | "medium" | "low"
}

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    label: "Completed",
  },
  "in-progress": {
    icon: Clock,
    color: "text-primary",
    bg: "bg-primary/10",
    label: "In Progress",
  },
  warning: {
    icon: AlertCircle,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    label: "Needs Attention",
  },
  new: {
    icon: Zap,
    color: "text-primary",
    bg: "bg-primary/10",
    label: "New",
  },
}

const spring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
}

interface ActivityListProps {
  items: ActivityItem[]
  selectedId: string | null
  onSelect: (id: string | null) => void
}

export function ActivityList({ items, selectedId, onSelect }: ActivityListProps) {
  const selectedItem = items.find((item) => item.id === selectedId)

  return (
    <GlassCard
      radius="lg"
      className="relative overflow-hidden p-5"
      hoverable={false}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay: 0.45 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">
          Recent Activity
        </h3>
        <span className="rounded-[8px] bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
          {items.length} items
        </span>
      </div>

      <div className="scroll-mask-y max-h-[400px] space-y-2 overflow-y-auto pr-1">
        {items.map((item, index) => {
          const config = statusConfig[item.status]
          const Icon = config.icon
          return (
            <motion.button
              key={item.id}
              layoutId={`activity-${item.id}`}
              onClick={() => onSelect(item.id)}
              className={cn(
                "group flex w-full items-center gap-3 rounded-[16px] p-3 text-left transition-colors",
                "hover:bg-foreground/[0.03] dark:hover:bg-foreground/[0.05]",
                selectedId === item.id && "bg-foreground/[0.04]"
              )}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...spring, delay: 0.5 + index * 0.05 }}
            >
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]",
                  config.bg
                )}
              >
                <Icon className={cn("h-4 w-4", config.color)} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {item.title}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden text-xs text-muted-foreground sm:block">
                  {item.time}
                </span>
                <ChevronRight className="h-4 w-4 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5" />
              </div>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            layoutId={`activity-${selectedItem.id}`}
            className="absolute inset-0 z-10 flex flex-col rounded-[32px] bg-background/95 p-6 backdrop-blur-xl dark:bg-background/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={spring}
          >
            <div className="mb-6 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-[12px]",
                    statusConfig[selectedItem.status].bg
                  )}
                >
                  {(() => {
                    const DetailIcon = statusConfig[selectedItem.status].icon
                    return (
                      <DetailIcon
                        className={cn(
                          "h-5 w-5",
                          statusConfig[selectedItem.status].color
                        )}
                      />
                    )
                  })()}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {selectedItem.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {selectedItem.description}
                  </p>
                </div>
              </div>
              <motion.button
                onClick={(e) => {
                  e.stopPropagation()
                  onSelect(null)
                }}
                className="flex h-8 w-8 items-center justify-center rounded-[10px] text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Close detail view"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            <div className="flex-1 space-y-4">
              <div className="rounded-[16px] bg-foreground/[0.03] p-4 dark:bg-foreground/[0.05]">
                <p className="text-sm leading-relaxed text-foreground/80">
                  {selectedItem.detail}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-[12px] bg-foreground/[0.03] p-3 dark:bg-foreground/[0.05]">
                  <p className="text-xs text-muted-foreground">Status</p>
                  <p className={cn("mt-0.5 text-sm font-semibold", statusConfig[selectedItem.status].color)}>
                    {statusConfig[selectedItem.status].label}
                  </p>
                </div>
                <div className="rounded-[12px] bg-foreground/[0.03] p-3 dark:bg-foreground/[0.05]">
                  <p className="text-xs text-muted-foreground">Assignee</p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                    {selectedItem.assignee}
                  </p>
                </div>
                <div className="rounded-[12px] bg-foreground/[0.03] p-3 dark:bg-foreground/[0.05]">
                  <p className="text-xs text-muted-foreground">Priority</p>
                  <p
                    className={cn(
                      "mt-0.5 text-sm font-semibold capitalize",
                      selectedItem.priority === "high" && "text-red-400",
                      selectedItem.priority === "medium" && "text-amber-500",
                      selectedItem.priority === "low" && "text-emerald-500"
                    )}
                  >
                    {selectedItem.priority}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>{selectedItem.time}</span>
              <span>Click outside to close</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}
