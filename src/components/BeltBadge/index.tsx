"use client"

import * as React from "react"
import { Badge, BadgeProps } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type BeltType =
  | "Faixa Branca"
  | "Faixa Azul"
  | "Faixa Roxa"
  | "Faixa Marrom"
  | "Faixa Preta"
  | string

interface BeltBadgeProps extends BadgeProps {
  graduacao: BeltType
}

const beltStyles: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  "Faixa Branca": {
    bg: "bg-slate-100 dark:bg-slate-800",
    text: "text-slate-900 dark:text-slate-100",
    border: "border-slate-300 dark:border-slate-600",
  },
  "Faixa Amarela": {
    bg: "bg-yellow-400",
    text: "text-yellow-950",
    border: "border-yellow-500",
  },
  "Faixa Verde": {
    bg: "bg-green-500",
    text: "text-white",
    border: "border-green-600",
  },
  "Faixa Azul": {
    bg: "bg-blue-500",
    text: "text-white",
    border: "border-blue-600",
  },
  "Faixa Roxa": {
    bg: "bg-purple-500",
    text: "text-white",
    border: "border-purple-600",
  },
  "Faixa Marrom": {
    bg: "bg-amber-700",
    text: "text-white",
    border: "border-amber-800",
  },
  "Faixa Preta": {
    bg: "bg-zinc-900 dark:bg-zinc-100",
    text: "text-white dark:text-zinc-900",
    border: "border-zinc-800 dark:border-zinc-300",
  },
}

export function BeltBadge({ graduacao, className, ...props }: BeltBadgeProps) {
  const style =
    beltStyles[graduacao] || {
      bg: "bg-emerald-500",
      text: "text-white",
      border: "border-emerald-600",
    }

  const displayLabel = graduacao.replace("Faixa ", "")

  return (
    <Badge
      className={cn("font-normal border", style.bg, style.text, className)}
      {...props}
    >
      {displayLabel}
    </Badge>
  )
}

export function getBeltStyles(graduacao: BeltType) {
  return (
    beltStyles[graduacao] || {
      bg: "bg-emerald-500",
      text: "text-white",
      border: "border-emerald-600",
    }
  )
}