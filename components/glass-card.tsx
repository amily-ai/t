"use client"

import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  className?: string
  radius?: "sm" | "md" | "lg" | "xl"
  hoverable?: boolean
}

const radiusMap = {
  sm: "rounded-[16px]",
  md: "rounded-[24px]",
  lg: "rounded-[32px]",
  xl: "rounded-[40px]",
}

const spring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
}

export function GlassCard({
  children,
  className,
  radius = "lg",
  hoverable = true,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "glass glass-highlight relative overflow-hidden",
        radiusMap[radius],
        className
      )}
      whileHover={
        hoverable
          ? {
              scale: 1.02,
              transition: spring,
            }
          : undefined
      }
      transition={spring}
      {...props}
    >
      {children}
    </motion.div>
  )
}
