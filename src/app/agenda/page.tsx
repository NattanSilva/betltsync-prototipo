"use client"

import * as React from "react"
import { Calendar, Clock, MapPin, User, Plus, ChevronLeft, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PageContainer, PageItem } from "@/components/PageContainer"
import { PageHeader } from "@/components/PageHeader"
import { EmptyState } from "@/components/EmptyState"
import { eventosMock, meses, formatDateShort } from "@/lib/data"

const tipoColors: Record<string, string> = {
  aula: "border-l-blue-500 bg-blue-500/5",
  evento: "border-l-amber-500 bg-amber-500/5",
  torneio: "border-l-rose-500 bg-rose-500/5",
  reuniao: "border-l-purple-500 bg-purple-500/5",
}

const tipoBadges: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "warning" }> = {
  aula: { label: "Aula", variant: "secondary" },
  evento: { label: "Evento", variant: "warning" },
  torneio: { label: "Torneio", variant: "destructive" },
  reuniao: { label: "Reunião", variant: "default" },
}

const tipoIcons: Record<string, string> = {
  aula: "bg-blue-500/10 text-blue-500",
  evento: "bg-amber-500/10 text-amber-500",
  torneio: "bg-rose-500/10 text-rose-500",
  reuniao: "bg-purple-500/10 text-purple-500",
}

export default function AgendaPage() {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  const hoje = mounted ? new Date() : new Date(2026, 4, 16)
  const mesAtual = hoje.getMonth()
  const anoAtual = hoje.getFullYear()

  const diasNoMes = new Date(anoAtual, mesAtual + 1, 0).getDate()
  const primeiroDia = new Date(anoAtual, mesAtual, 1).getDay()

  const eventosOrdenados = [...eventosMock].sort((a, b) => a.data.getTime() - b.data.getTime())

  const eventosDoMes = eventosOrdenados.filter(
    (e) => e.data.getMonth() === mesAtual && e.data.getFullYear() === anoAtual
  )

  return (
    <PageContainer className="space-y-6">
      <PageItem>
        <PageHeader
          title="Agenda"
          description={`${meses[mesAtual]} ${anoAtual} • ${eventosMock.length} eventos`}
          action={{ label: "Novo Evento", onClick: () => {}, icon: Plus }}
        />
      </PageItem>

      <PageItem>
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                <CardTitle className="text-base">{meses[mesAtual]} {anoAtual}</CardTitle>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronLeft className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronRight className="h-4 w-4" /></Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1 mb-1">
              {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((d) => (
                <div key={d} className="text-center text-xs font-medium text-muted-foreground py-2">
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: primeiroDia }).map((_, i) => (
                <div key={`empty-${i}`} className="min-h-[80px] rounded-lg bg-muted/20" />
              ))}
              {Array.from({ length: diasNoMes }).map((_, i) => {
                const dia = i + 1
                const eventosDoDia = eventosDoMes.filter((e) => e.data.getDate() === dia)
                const isToday = dia === hoje.getDate()
                return (
                  <div
                    key={dia}
                    className={`min-h-[80px] rounded-lg border p-1.5 transition-all duration-200 hover:border-primary/30 cursor-pointer ${
                      isToday ? "border-primary bg-primary/5" : "border-border/50"
                    }`}
                  >
                    <span className={`text-xs font-medium ${isToday ? "text-primary" : "text-muted-foreground"}`}>
                      {dia}
                    </span>
                    <div className="mt-1 space-y-0.5">
                      {eventosDoDia.slice(0, 2).map((e) => (
                        <div
                          key={e.id}
                          className={`text-[8px] leading-tight px-1 py-0.5 rounded truncate ${
                            tipoIcons[e.tipo]
                          }`}
                        >
                          {e.titulo}
                        </div>
                      ))}
                      {eventosDoDia.length > 2 && (
                        <div className="text-[8px] text-muted-foreground font-medium px-1">
                          +{eventosDoDia.length - 2} mais
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </PageItem>

      <PageItem>
        <Card>
          <CardHeader>
            <CardTitle>Todos os Eventos</CardTitle>
            <CardDescription>Próximos eventos e aulas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {eventosOrdenados.map((evento) => {
                const tipo = tipoBadges[evento.tipo]
                return (
                  <div
                    key={evento.id}
                    className={`rounded-xl border-l-4 p-4 transition-all duration-200 hover:shadow-md cursor-pointer ${
                      tipoColors[evento.tipo]
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant={tipo.variant} className="text-[10px]">{tipo.label}</Badge>
                          <span className="text-xs text-muted-foreground">{formatDateShort(evento.data)}</span>
                        </div>
                        <h4 className="font-semibold text-sm mb-0.5">{evento.titulo}</h4>
                        <p className="text-xs text-muted-foreground mb-2">{evento.descricao}</p>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {evento.horarioInicio} - {evento.horarioFim}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {evento.instrutor}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {evento.local}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </PageItem>
    </PageContainer>
  )
}