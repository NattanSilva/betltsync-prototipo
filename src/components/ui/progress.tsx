"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  variant?: "default" | "primary"
}

function Progress({ className, value, max = 100, variant = "default", ...props }: ProgressProps) {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <div
      className={cn(
        "h-2 w-full rounded-full bg-muted overflow-hidden",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-500 ease-out",
          variant === "primary" ? "bg-primary" : "bg-primary/70"
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

export { Progress }
