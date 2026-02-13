"use client"

import { GlassCard } from "@/components/glass-card"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"

const areaData = [
  { name: "Jan", value: 2400 },
  { name: "Feb", value: 1398 },
  { name: "Mar", value: 4800 },
  { name: "Apr", value: 3908 },
  { name: "May", value: 4800 },
  { name: "Jun", value: 3490 },
  { name: "Jul", value: 5300 },
]

const barData = [
  { name: "Mon", tasks: 12, completed: 8 },
  { name: "Tue", tasks: 19, completed: 14 },
  { name: "Wed", tasks: 8, completed: 7 },
  { name: "Thu", tasks: 15, completed: 12 },
  { name: "Fri", tasks: 22, completed: 18 },
  { name: "Sat", tasks: 6, completed: 5 },
  { name: "Sun", tasks: 3, completed: 2 },
]

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass glass-highlight rounded-[12px] px-3 py-2 text-xs">
      <p className="mb-1 font-medium text-foreground">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-muted-foreground">
          {entry.name}: <span className="font-semibold text-foreground">{entry.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  )
}

export function RevenueChart() {
  return (
    <GlassCard
      radius="lg"
      className="p-5"
      hoverable={false}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.35 }}
    >
      <h3 className="mb-4 text-sm font-medium text-muted-foreground">
        Revenue Overview
      </h3>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={areaData}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(215, 90%, 58%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(215, 90%, 58%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(220, 15%, 88%)"
              strokeOpacity={0.3}
              vertical={false}
            />
            <XAxis
              dataKey="name"
              tick={{ fill: "hsl(220, 10%, 45%)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "hsl(220, 10%, 45%)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="value"
              name="Revenue"
              stroke="hsl(215, 90%, 58%)"
              strokeWidth={2}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}

export function TasksChart() {
  return (
    <GlassCard
      radius="lg"
      className="p-5"
      hoverable={false}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.4 }}
    >
      <h3 className="mb-4 text-sm font-medium text-muted-foreground">
        Weekly Tasks
      </h3>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData} barGap={4}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(220, 15%, 88%)"
              strokeOpacity={0.3}
              vertical={false}
            />
            <XAxis
              dataKey="name"
              tick={{ fill: "hsl(220, 10%, 45%)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "hsl(220, 10%, 45%)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={30}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="tasks"
              name="Total"
              fill="hsl(215, 90%, 58%)"
              opacity={0.3}
              radius={[6, 6, 0, 0]}
            />
            <Bar
              dataKey="completed"
              name="Done"
              fill="hsl(215, 90%, 58%)"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
