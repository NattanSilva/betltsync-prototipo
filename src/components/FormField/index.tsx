"use client"

import * as React from "react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export function FormField({
  label,
  className,
  id,
  ...props
}: FormFieldProps) {
  const inputId = id || React.useId()

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium">
          {label}
        </label>
      )}
      <Input id={inputId} className={className} {...props} />
    </div>
  )
}

interface FormFieldGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function FormFieldGrid({
  children,
  className,
  ...props
}: FormFieldGridProps) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)} {...props}>
      {children}
    </div>
  )
}

interface FormFieldSpanProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  span?: number
}

export function FormFieldSpan({
  children,
  span = 1,
  className,
  ...props
}: FormFieldSpanProps) {
  return (
    <div
      className={cn(span === 2 && "sm:col-span-2", className)}
      {...props}
    >
      {children}
    </div>
  )
}