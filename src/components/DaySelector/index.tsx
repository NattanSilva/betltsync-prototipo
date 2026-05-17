"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface DaySelectorProps {
  days: string[]
  selectedDay: number
  onDayChange: (day: number) => void
  className?: string
}

export function DaySelector({
  days,
  selectedDay,
  onDayChange,
  className,
}: DaySelectorProps) {
  return (
    <Card className={className}>
      <CardContent className="p-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-thin">
          {days.map((nome, i) => (
            <Button
              key={i}
              variant={selectedDay === i ? "default" : "ghost"}
              size="sm"
              onClick={() => onDayChange(i)}
              className="flex-shrink-0"
            >
              {nome}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface WeeklyChartProps {
  days: string[]
  data: number[]
  selectedDay: number
  onDayChange: (day: number) => void
  className?: string
}

export function WeeklyChart({
  days,
  data,
  selectedDay,
  onDayChange,
  className,
}: WeeklyChartProps) {
  const max = Math.max(...data, 1)

  return (
    <Card className={className}>
      <CardContent className="pt-6">
        <div className="grid grid-cols-7 gap-2">
          {days.map((nome, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1.5 cursor-pointer"
              onClick={() => onDayChange(i)}
            >
              <span className="text-[10px] font-medium text-muted-foreground">
                {nome.slice(0, 3)}
              </span>
              <div className="w-full flex flex-col items-center gap-1">
                <div
                  className={cn(
                    "w-full rounded-md transition-all duration-300",
                    selectedDay === i ? "bg-primary" : "bg-muted"
                  )}
                  style={{ height: `${Math.max((data[i] / max) * 60, 8)}px` }}
                />
                <span
                  className={cn(
                    "text-xs font-bold",
                    selectedDay === i ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {data[i]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}