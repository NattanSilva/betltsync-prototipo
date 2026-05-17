"use client"

import * as React from "react"
import { Menu, Bell, Search, GraduationCap, AlertCircle, Calendar, User } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar } from "@/components/ui/avatar"
import { ModeToggle } from "@/components/ModeToggle"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface HeaderProps {
  onMenuClick: () => void
  title?: string
}

const notifications = [
  { id: 1, type: "warning", title: "Mensalidade em atraso", desc: "Juliana Costa - venceu há 2 dias", time: "2h", icon: AlertCircle, iconBg: "bg-amber-500/10", iconColor: "text-amber-500" },
  { id: 2, type: "success", title: "Novo aluno cadastrado", desc: "Diego Martins entrou hoje", time: "5h", icon: User, iconBg: "bg-emerald-500/10", iconColor: "text-emerald-500" },
  { id: 3, type: "info", title: "Torneio próximo", desc: "Torneio Interno no sábado", time: "1d", icon: Calendar, iconBg: "bg-purple-500/10", iconColor: "text-purple-500" },
]

export function Header({ onMenuClick, title }: HeaderProps) {
  const [showAllNotifications, setShowAllNotifications] = React.useState(false)

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-2 sm:gap-4 border-b border-border/50 bg-background/80 backdrop-blur-xl px-3 sm:px-4 lg:px-6">
      <Button
        variant="ghost"
        size="icon"
        onClick={onMenuClick}
        className="lg:hidden flex-shrink-0"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex items-center gap-2 lg:hidden flex-shrink-0">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <GraduationCap className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="text-lg font-bold">BeltSync</span>
      </div>

      {title && (
        <h1 className="hidden text-xl font-semibold lg:block flex-shrink-0">{title}</h1>
      )}

      <div className="flex-1" />

      <div className="relative hidden md:block w-48 lg:w-64 flex-shrink-0">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar..."
          className="pl-9 h-9 rounded-lg bg-muted/50 border-none focus-visible:ring-1"
        />
      </div>

      <ModeToggle />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="relative flex-shrink-0">
            <Bell className="h-5 w-5" />
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground"
            >
              {notifications.length}
            </motion.span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80 p-0" asChild>
          <div className="rounded-xl border bg-background shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/30">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                <span className="font-semibold text-sm">Notificações</span>
              </div>
              <span className="text-xs text-muted-foreground">{notifications.length} novas</span>
            </div>
            <ScrollArea className="h-[280px]">
              <div className="p-2">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
                  >
                    <div className={`p-2 rounded-lg ${notif.iconBg} ${notif.iconColor} flex-shrink-0`}>
                      <notif.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium group-hover:text-primary transition-colors">{notif.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{notif.desc}</p>
                      <p className="text-[10px] text-muted-foreground/60 mt-1">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="p-3 border-t bg-muted/30">
              <Button variant="ghost" size="sm" className="w-full text-xs" onClick={() => setShowAllNotifications(true)}>
                Ver todas as notificações
              </Button>
            </div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-9 gap-2 rounded-full pl-1 pr-2 sm:pr-3 flex-shrink-0">
            <Avatar
              size="sm"
              fallback="AD"
              className="ring-2 ring-primary/20"
            />
            <span className="hidden sm:block text-sm font-medium">Admin</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 p-2" asChild>
          <div className="rounded-xl border bg-background shadow-xl overflow-hidden">
            <div className="px-4 py-3 border-b bg-muted/30">
              <p className="font-semibold text-sm">Administrador</p>
              <p className="text-xs text-muted-foreground">admin@beltsync.com</p>
            </div>
            <div className="p-2">
              <DropdownMenuItem className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted cursor-pointer">
                <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-500">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="text-sm">Meu Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted cursor-pointer">
                <div className="p-1.5 rounded-md bg-purple-500/10 text-purple-500">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-sm">Configurações</span>
              </DropdownMenuItem>
            </div>
            <div className="p-2 border-t">
              <DropdownMenuItem className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-destructive/10 cursor-pointer text-destructive">
                <div className="p-1.5 rounded-md bg-destructive/10 text-destructive">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </div>
                <span className="text-sm">Sair da conta</span>
              </DropdownMenuItem>
            </div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}