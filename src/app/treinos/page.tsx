"use client"

import * as React from "react"
import { Plus, Clock, Users, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { PageContainer, PageItem } from "@/components/PageContainer"
import { PageHeader } from "@/components/PageHeader"
import { DaySelector, WeeklyChart } from "@/components/DaySelector"
import { EmptyState } from "@/components/EmptyState"
import { treinoNivelColors, treinoNivelBadges, getNivelLabel, getNivelCor } from "@/lib/data"
import { treinosMock, diasSemana } from "@/lib/data"

export default function TreinosPage() {
  const [mounted, setMounted] = React.useState(false)
  const [dia, setDia] = React.useState(5)

  React.useEffect(() => {
    setMounted(true)
    setDia(new Date().getDay())
  }, [])

  const treinosDoDia = mounted ? treinosMock.filter((t) => t.diaSemana === dia) : []

  const weeklyData = diasSemana.map((_, i) => treinosMock.filter((t) => t.diaSemana === i).length)

  return (
    <PageContainer className="space-y-6">
      <PageItem>
        <PageHeader
          title="Treinos"
          description={`${treinosMock.length} aulas semanais`}
          action={{ label: "Novo Treino", onClick: () => {}, icon: Plus }}
        />
      </PageItem>

      <PageItem>
        <DaySelector
          days={diasSemana}
          selectedDay={dia}
          onDayChange={setDia}
        />
      </PageItem>

      {treinosDoDia.length === 0 ? (
        <PageItem>
          <EmptyState
            icon={Plus}
            title="Nenhum treino neste dia"
            description="Selecione outro dia da semana"
          />
        </PageItem>
      ) : (
        <PageItem>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {treinosDoDia.map((treino) => (
              <Card
                key={treino.id}
                className={`relative overflow-hidden border-l-4 ${treinoNivelColors[treino.nivel]} hover:shadow-lg transition-all duration-200 group cursor-pointer`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-base">{treino.titulo}</CardTitle>
                      <CardDescription className="text-xs">{treino.descricao}</CardDescription>
                    </div>
                    <Badge variant="outline" className={`text-[10px] ${treinoNivelBadges[treino.nivel]}`}>
                      {getNivelLabel(treino.nivel)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{treino.horario} ({treino.duracao}min)</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span className="truncate">{treino.instrutor}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>{treino.inscritos}/{treino.capacidade} alunos</span>
                      </div>
                      <span>{Math.round((treino.inscritos / treino.capacidade) * 100)}%</span>
                    </div>
                    <Progress value={(treino.inscritos / treino.capacidade) * 100} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </PageItem>
      )}

      <PageItem>
        <Card>
          <CardHeader>
            <CardTitle>Visão Semanal</CardTitle>
            <CardDescription>Distribuição de aulas por dia</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {diasSemana.map((nome, i) => {
                const count = weeklyData[i]
                const max = Math.max(...weeklyData, 1)
                return (
                  <div key={i} className="flex flex-col items-center gap-1.5">
                    <span className="text-[10px] font-medium text-muted-foreground">{nome.slice(0, 3)}</span>
                    <div className="w-full flex flex-col items-center gap-1">
                      <div
                        className={`w-full rounded-md transition-all duration-300 ${dia === i ? "bg-primary" : "bg-muted"}`}
                        style={{ height: `${Math.max((count / max) * 60, 8)}px` }}
                      />
                      <span className={`text-xs font-bold ${dia === i ? "text-primary" : "text-muted-foreground"}`}>
                        {count}
                      </span>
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