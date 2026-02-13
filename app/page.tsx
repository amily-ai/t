"use client"

import { useState } from "react"
import {
  TrendingUp,
  Users,
  FolderKanban,
  Zap,
} from "lucide-react"
import { SidebarNav } from "@/components/sidebar-nav"
import { MobileTabBar } from "@/components/mobile-tab-bar"
import { MeshBackground } from "@/components/mesh-background"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatWidget } from "@/components/dashboard/stat-widget"
import { RevenueChart, TasksChart } from "@/components/dashboard/chart-widget"
import { ActivityList, type ActivityItem } from "@/components/dashboard/activity-list"
import { TeamWidget } from "@/components/dashboard/team-widget"

const stats = [
  {
    title: "Total Revenue",
    value: "$48,290",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
  {
    title: "Active Users",
    value: "2,420",
    change: "+8.1%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Projects",
    value: "37",
    change: "+3",
    changeType: "positive" as const,
    icon: FolderKanban,
  },
  {
    title: "Uptime",
    value: "99.98%",
    change: "0.0%",
    changeType: "neutral" as const,
    icon: Zap,
  },
]

const activities: ActivityItem[] = [
  {
    id: "1",
    title: "New deployment successful",
    description: "Production v2.4.1 deployed to all regions",
    status: "completed",
    time: "2m ago",
    detail:
      "The latest deployment includes performance optimizations reducing initial load time by 23%. All health checks passed across US-East, EU-West, and AP-Southeast regions. Zero downtime migration completed.",
    assignee: "Alex Chen",
    priority: "high",
  },
  {
    id: "2",
    title: "API rate limit warning",
    description: "Usage approaching 80% of plan limit",
    status: "warning",
    time: "15m ago",
    detail:
      "Current API consumption is at 78% of the monthly allocation. At the current rate, the limit will be reached in approximately 5 days. Consider upgrading the plan or implementing request batching.",
    assignee: "James Li",
    priority: "high",
  },
  {
    id: "3",
    title: "User onboarding flow updated",
    description: "New 3-step wizard replacing old form",
    status: "in-progress",
    time: "1h ago",
    detail:
      "Redesigned onboarding flow with progressive disclosure pattern. Step 1: Account basics, Step 2: Workspace setup, Step 3: Team invites. A/B testing shows 34% higher completion rate in staging.",
    assignee: "Sara Kim",
    priority: "medium",
  },
  {
    id: "4",
    title: "ML model retrained",
    description: "Recommendation engine v3 ready for review",
    status: "new",
    time: "3h ago",
    detail:
      "Updated the recommendation model with the latest 30 days of interaction data. Precision improved by 8.2% and recall by 5.7% on the validation set. Pending A/B test approval before production rollout.",
    assignee: "Maya Patel",
    priority: "medium",
  },
  {
    id: "5",
    title: "Database migration completed",
    description: "Schema v14 applied to all shards",
    status: "completed",
    time: "5h ago",
    detail:
      "Successfully migrated all 12 database shards to schema version 14. Added composite indexes on frequently queried columns, resulting in 40% faster read operations on the main dashboard queries.",
    assignee: "Tom Wright",
    priority: "low",
  },
  {
    id: "6",
    title: "Security audit scheduled",
    description: "Quarterly penetration test next week",
    status: "in-progress",
    time: "1d ago",
    detail:
      "Third-party security firm engaged for comprehensive penetration testing. Scope includes API endpoints, authentication flows, and infrastructure security. Pre-audit checklist is 60% complete.",
    assignee: "Alex Chen",
    priority: "high",
  },
]

export default function Page() {
  const [activeNav, setActiveNav] = useState("dashboard")
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null)

  return (
    <div className="relative min-h-screen">
      <MeshBackground />

      <SidebarNav activeItem={activeNav} onItemClick={setActiveNav} />

      <main className="px-4 pb-28 pt-6 lg:ml-[96px] lg:px-8 lg:pb-8 lg:pt-8">
        <div className="mx-auto max-w-6xl">
          <DashboardHeader />

          <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key metrics">
            {stats.map((stat, index) => (
              <StatWidget key={stat.title} {...stat} index={index} />
            ))}
          </section>

          <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2" aria-label="Charts">
            <RevenueChart />
            <TasksChart />
          </section>

          <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3" aria-label="Activity and team">
            <div className="lg:col-span-2">
              <ActivityList
                items={activities}
                selectedId={selectedActivity}
                onSelect={setSelectedActivity}
              />
            </div>
            <TeamWidget />
          </section>
        </div>
      </main>

      <MobileTabBar activeItem={activeNav} onItemClick={setActiveNav} />
    </div>
  )
}
