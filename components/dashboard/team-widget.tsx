"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/glass-card"

interface TeamMember {
  name: string
  role: string
  initials: string
  color: string
  status: "online" | "away" | "offline"
}

const members: TeamMember[] = [
  { name: "Alex Chen", role: "Lead Engineer", initials: "AC", color: "bg-blue-500", status: "online" },
  { name: "Sara Kim", role: "Product Design", initials: "SK", color: "bg-emerald-500", status: "online" },
  { name: "James Li", role: "Backend Dev", initials: "JL", color: "bg-amber-500", status: "away" },
  { name: "Maya Patel", role: "Data Science", initials: "MP", color: "bg-rose-500", status: "online" },
  { name: "Tom Wright", role: "DevOps", initials: "TW", color: "bg-cyan-500", status: "offline" },
]

const spring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
}

const statusColors = {
  online: "bg-emerald-500",
  away: "bg-amber-500",
  offline: "bg-foreground/20",
}

export function TeamWidget() {
  return (
    <GlassCard
      radius="lg"
      className="p-5"
      hoverable={false}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay: 0.5 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">
          Team Members
        </h3>
        <span className="text-xs text-muted-foreground">
          {members.filter((m) => m.status === "online").length} online
        </span>
      </div>

      <div className="space-y-3">
        {members.map((member, i) => (
          <motion.div
            key={member.name}
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...spring, delay: 0.55 + i * 0.06 }}
          >
            <div className="relative">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full ${member.color} text-xs font-bold text-white`}
              >
                {member.initials}
              </div>
              <div
                className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background ${statusColors[member.status]}`}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {member.name}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {member.role}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  )
}
