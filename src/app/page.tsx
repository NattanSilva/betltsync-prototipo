"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Users,
  CreditCard,
  TrendingUp,
  DollarSign,
  Activity,
  Calendar,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Dumbbell,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  alunosMock,
  mensalidadesMock,
  treinosMock,
  eventosMock,
  financeiroMock,
  getIniciais,
  formatCurrency,
  formatDateShort,
  totalEntradasMes,
  totalSaidasMes,
} from "@/lib/data"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
}

export default function DashboardPage() {
  const [mounted, setMounted] = React.useState(false)
  const [now, setNow] = React.useState(() => new Date(2026, 4, 16))

  React.useEffect(() => {
    setMounted(true)
    setNow(new Date())
  }, [])

  const mes = now.getMonth() + 1
  const ano = now.getFullYear()
  const diaSemana = now.getDay()

  const totalAlunos = alunosMock.filter((a) => a.ativo).length
  const totalInativos = alunosMock.filter((a) => !a.ativo).length
  const receitaMes = totalEntradasMes(mes, ano)
  const despesaMes = totalSaidasMes(mes, ano)
  const saldoMes = receitaMes - despesaMes
  const aulasHoje = mounted ? treinosMock.filter((t) => t.diaSemana === diaSemana).length : 0
  const alunosInscritos = mounted ? treinosMock.filter((t) => t.diaSemana === diaSemana).reduce((acc, t) => acc + t.inscritos, 0) : 0
  const mensalidadesPendentes = mensalidadesMock.filter((m) => m.status === "pendente" || m.status === "atrasado").length
  const totalPagoMes = mensalidadesMock.filter((m) => m.mes === mes && m.ano === ano && m.status === "pago").reduce((acc, m) => acc + m.valor, 0)
  const totalPendenteMes = mensalidadesMock.filter((m) => m.mes === mes && m.ano === ano && (m.status === "pendente" || m.status === "atrasado")).reduce((acc, m) => acc + m.valor, 0)

  // Dados do grafico financeiro (ultimos 6 meses)
  const meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"]
  const receitasChart = mounted ? meses.map((_, i) => totalEntradasMes(i + 1, ano) || Math.random() * 5000 + 3000) : meses.map(() => 4000)
  const despesasChart = mounted ? meses.map((_, i) => totalSaidasMes(i + 1, ano) || Math.random() * 3000 + 2000) : meses.map(() => 2500)
  const maxValor = Math.max(...receitasChart, ...despesasChart)

  // Alunos mais frequentes
  const topFrequencia = [...alunosMock].filter((a) => a.ativo).sort((a, b) => b.frequenciaSemanal - a.frequenciaSemanal).slice(0, 5)

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Alunos Ativos", value: totalAlunos, icon: Users, change: "+12%", changeUp: true, color: "from-blue-500/20 to-blue-600/10", iconColor: "text-blue-500" },
          { title: "Receita do Mês", value: formatCurrency(receitaMes), icon: DollarSign, change: "+8%", changeUp: true, color: "from-emerald-500/20 to-emerald-600/10", iconColor: "text-emerald-500" },
          { title: "Mens. Pendentes", value: mensalidadesPendentes, icon: CreditCard, change: "-3%", changeUp: false, color: "from-amber-500/20 to-amber-600/10", iconColor: "text-amber-500" },
          { title: "Aulas Hoje", value: aulasHoje, icon: Dumbbell, change: `${alunosInscritos} alunos`, changeUp: true, color: "from-purple-500/20 to-purple-600/10", iconColor: "text-purple-500" },
        ].map((metric, i) => {
          const Icon = metric.icon
          return (
            <motion.div key={i} variants={item}>
              <Card className="relative overflow-hidden group">
                <div className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-50`} />
                <CardContent className="relative p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                      <p className="text-2xl font-bold tracking-tight">{metric.value}</p>
                      <div className={`flex items-center gap-1 text-xs font-medium ${metric.changeUp ? "text-emerald-500" : "text-destructive"}`}>
                        {metric.changeUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {metric.change}
                      </div>
                    </div>
                    <div className={`rounded-xl bg-gradient-to-br ${metric.color} p-3 ${metric.iconColor}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Financial Chart */}
        <motion.div variants={item}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Financeiro</CardTitle>
                <CardDescription>Receitas vs Despesas - {ano}</CardDescription>
              </div>
              <Badge variant="outline" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                {formatCurrency(saldoMes)}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 h-48">
                {meses.map((mesNome, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex flex-col gap-0.5 items-center h-full justify-end">
                      <div
                        className="w-full rounded-t bg-primary/20 transition-all duration-500 hover:bg-primary/30"
                        style={{ height: `${(receitasChart[i] / maxValor) * 100}%` }}
                        title={`Receita: ${formatCurrency(receitasChart[i])}`}
                      />
                      <div
                        className="w-full rounded-t bg-destructive/20 transition-all duration-500 hover:bg-destructive/30"
                        style={{ height: `${(despesasChart[i] / maxValor) * 100}%` }}
                        title={`Despesa: ${formatCurrency(despesasChart[i])}`}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground">{mesNome}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded bg-primary/20" />
                  Receitas
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded bg-destructive/20" />
                  Despesas
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Students by belt */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle>Alunos por Graduação</CardTitle>
              <CardDescription>Distribuição atual</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { belt: "Faixa Branca", count: alunosMock.filter((a) => a.graduacao === "Faixa Branca").length, color: "bg-foreground" },
                  { belt: "Faixa Azul", count: alunosMock.filter((a) => a.graduacao === "Faixa Azul").length, color: "bg-blue-500" },
                  { belt: "Faixa Roxa", count: alunosMock.filter((a) => a.graduacao === "Faixa Roxa").length, color: "bg-purple-500" },
                  { belt: "Faixa Marrom", count: alunosMock.filter((a) => a.graduacao === "Faixa Marrom").length, color: "bg-amber-800" },
                  { belt: "Faixa Preta", count: alunosMock.filter((a) => a.graduacao === "Faixa Preta").length, color: "bg-zinc-900 dark:bg-zinc-100" },
                  { belt: "Outras", count: alunosMock.filter((a) => !["Faixa Branca", "Faixa Azul", "Faixa Roxa", "Faixa Marrom", "Faixa Preta"].includes(a.graduacao)).length, color: "bg-emerald-500" },
                ].map((belt, i) => {
                  const total = alunosMock.length
                  const pct = total > 0 ? (belt.count / total) * 100 : 0
                  return (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{belt.belt}</span>
                        <span className="text-muted-foreground">{belt.count} alunos</span>
                      </div>
                      <Progress value={pct} variant="default" className={belt.color} />
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Payments */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Últimos Pagamentos</CardTitle>
                <CardDescription>Mensalidades recentes</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="gap-1 text-xs">
                Ver todos <ChevronRight className="h-3 w-3" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mensalidadesMock
                  .filter((m) => m.status === "pago")
                  .slice(0, 5)
                  .map((m, i) => (
                    <div key={m.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <Avatar fallback={getIniciais(m.alunoNome)} size="sm" />
                        <div>
                          <p className="text-sm font-medium">{m.alunoNome}</p>
                          <p className="text-xs text-muted-foreground">{formatDateShort(m.dataPagamento!)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">{formatCurrency(m.valor)}</span>
                        <Badge variant="success" className="text-[10px]">Pago</Badge>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Frequency */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle>Maior Frequência</CardTitle>
              <CardDescription>Top 5 alunos mais presentes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topFrequencia.map((aluno, i) => (
                  <div key={aluno.id} className="flex items-center gap-3">
                    <span className="text-xs font-bold text-muted-foreground w-4">#{i + 1}</span>
                    <Avatar fallback={getIniciais(aluno.nome)} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{aluno.nome}</p>
                      <p className="text-xs text-muted-foreground">{aluno.graduacao}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">{aluno.frequenciaSemanal}x</p>
                      <p className="text-[10px] text-muted-foreground">/semana</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Upcoming Events */}
      <motion.div variants={item}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Próximos Eventos</CardTitle>
              <CardDescription>Agenda dos próximos dias</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="gap-1 text-xs">
              Ver agenda <ChevronRight className="h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {eventosMock.slice(0, 4).map((evento, i) => (
                <div key={evento.id} className="p-4 rounded-xl border border-border/50 bg-muted/30 hover:bg-muted/50 transition-all duration-200 cursor-pointer group">
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant={evento.tipo === "torneio" ? "destructive" : evento.tipo === "evento" ? "warning" : "secondary"}>
                      {evento.tipo === "aula" ? "Aula" : evento.tipo === "torneio" ? "Torneio" : evento.tipo === "evento" ? "Evento" : "Reunião"}
                    </Badge>
                    <Calendar className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-sm font-semibold mb-0.5">{evento.titulo}</p>
                  <p className="text-xs text-muted-foreground mb-2">{formatDateShort(evento.data)} • {evento.horarioInicio}</p>
                  <p className="text-xs text-muted-foreground/70">{evento.instrutor} • {evento.local}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
