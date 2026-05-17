"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Sun, Moon, Monitor } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "@/types/icons"

interface ThemeOption {
  value: string
  label: string
  icon: LucideIcon
  desc: string
}

interface ThemeSelectorProps {
  className?: string
}

const defaultOptions: ThemeOption[] = [
  { value: "light", label: "Claro", icon: Sun, desc: "Tema claro para uso diurno" },
  { value: "dark", label: "Escuro", icon: Moon, desc: "Tema escuro para ambientes com pouca luz" },
  { value: "system", label: "Sistema", icon: Monitor, desc: "Segue a preferência do sistema" },
]

export function ThemeSelector({ className }: ThemeSelectorProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  return (
    <Card className={className}>
      <CardContent className="pt-6">
        <div className="grid gap-3 sm:grid-cols-3">
          {defaultOptions.map((opt) => {
            const Icon = opt.icon
            const isActive = mounted && theme === opt.value

            return (
              <button
                key={opt.value}
                onClick={() => setTheme(opt.value)}
                className={cn(
                  "relative flex items-start gap-3 rounded-xl border-2 p-4 text-left transition-all duration-200 hover:shadow-md",
                  isActive
                    ? "border-primary bg-primary/5"
                    : "border-border/50 hover:border-border"
                )}
              >
                <div
                  className={cn(
                    "p-2 rounded-lg",
                    isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{opt.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{opt.desc}</p>
                </div>
                {isActive && (
                  <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
                )}
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}