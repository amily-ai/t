"use client"

import { motion } from "framer-motion"

export function MeshBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-background" />

      {/* Light mode mesh */}
      <div className="absolute inset-0 dark:opacity-0">
        <motion.div
          className="absolute -left-[20%] -top-[20%] h-[60%] w-[60%] rounded-full bg-blue-400/15 blur-[120px]"
          animate={{
            x: [0, 30, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-[10%] -right-[10%] h-[50%] w-[50%] rounded-full bg-cyan-400/10 blur-[120px]"
          animate={{
            x: [0, -20, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute left-[30%] top-[40%] h-[40%] w-[40%] rounded-full bg-indigo-300/10 blur-[100px]"
          animate={{
            x: [0, -15, 0],
            y: [0, 15, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Dark mode mesh */}
      <div className="absolute inset-0 opacity-0 dark:opacity-100">
        <motion.div
          className="absolute -left-[15%] -top-[15%] h-[50%] w-[50%] rounded-full bg-blue-600/10 blur-[120px]"
          animate={{
            x: [0, 30, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-[10%] -right-[10%] h-[45%] w-[45%] rounded-full bg-cyan-600/8 blur-[120px]"
          animate={{
            x: [0, -20, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute left-[40%] top-[30%] h-[35%] w-[35%] rounded-full bg-indigo-500/6 blur-[100px]"
          animate={{
            x: [0, -15, 0],
            y: [0, 15, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>
    </div>
  )
}
