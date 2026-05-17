"use client"

import * as React from "react"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "@/types/icons"

interface StatsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  value: string
  icon: LucideIcon
  change?: string
  up?: boolean
  gradient?: string
  valueColor?: string
}

export function StatsCard({
  title,
  value,
  icon: Icon,
  change,
  up,
  gradient = "from-primary/20 to-primary/10",
  valueColor,
  className,
  ...props
}: StatsCardProps) {
  return (
    <Card className={cn("relative overflow-hidden", className)} {...props}>
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-50", gradient)} />
      <CardContent className="relative p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className={cn("text-2xl font-bold", valueColor)}>{value}</p>
            {change && (
              <div
                className={cn(
                  "flex items-center gap-1 text-xs font-medium",
                  up ? "text-emerald-500" : "text-destructive"
                )}
              >
                {up ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {change}
              </div>
            )}
          </div>
          <div className={cn("rounded-xl bg-gradient-to-br p-3", gradient)}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface StatsGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  columns?: 2 | 3 | 4
}

export function StatsGrid({
  children,
  columns = 4,
  className,
  ...props
}: StatsGridProps) {
  const gridCols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }

  return (
    <div
      className={cn("grid gap-4", gridCols[columns], className)}
      {...props}
    >
      {children}
    </div>
  )
}