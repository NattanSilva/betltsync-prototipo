"use client"

import * as React from "react"
import { DollarSign, TrendingUp, TrendingDown, Download, Plus, Search, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PageContainer, PageItem } from "@/components/PageContainer"
import { PageHeader } from "@/components/PageHeader"
import { StatsCard, StatsGrid } from "@/components/StatsCard"
import { SearchFilters } from "@/components/SearchFilters"
import { DataTable } from "@/components/DataTable"
import { financeiroMock, formatCurrency, formatDateShort } from "@/lib/data"

export default function FinanceiroPage() {
  const [search, setSearch] = React.useState("")
  const [filtroTipo, setFiltroTipo] = React.useState("todos")
  const [chartData, setChartData] = React.useState<{ receitas: number[]; despesas: number[] } | null>(null)

  React.useEffect(() => {
    const meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"]
    const receitas = meses.map(() => Math.random() * 8000 + 4000)
    const despesas = meses.map(() => Math.random() * 5000 + 2500)
    setChartData({ receitas, despesas })
  }, [])

  const totalEntradas = financeiroMock.filter((t) => t.tipo === "entrada" && t.status === "confirmado").reduce((acc, t) => acc + t.valor, 0)
  const totalSaidas = financeiroMock.filter((t) => t.tipo === "saida" && t.status === "confirmado").reduce((acc, t) => acc + t.valor, 0)
  const saldo = totalEntradas - totalSaidas

  const filtered = financeiroMock.filter((t) => {
    const matchSearch = t.descricao.toLowerCase().includes(search.toLowerCase())
    const matchTipo = filtroTipo === "todos" || t.tipo === filtroTipo
    return matchSearch && matchTipo
  })

  const meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"]
  const receitas = chartData?.receitas || meses.map(() => 5000)
  const despesas = chartData?.despesas || meses.map(() => 3000)
  const maxValor = Math.max(...receitas, ...despesas)

  const columns = [
    {
      key: "descricao",
      header: "Descrição",
      cell: (t: typeof financeiroMock[0]) => (
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg ${t.tipo === "entrada" ? "bg-emerald-500/10" : "bg-destructive/10"}`}>
            {t.tipo === "entrada" ? (
              <ArrowUpRight className={`h-4 w-4 ${t.tipo === "entrada" ? "text-emerald-500" : "text-destructive"}`} />
            ) : (
              <ArrowDownRight className="h-4 w-4 text-destructive" />
            )}
          </div>
          <span className="font-medium">{t.descricao}</span>
        </div>
      ),
    },
    {
      key: "categoria",
      header: "Categoria",
      cell: (t: typeof financeiroMock[0]) => (
        <Badge variant="outline" className="font-normal text-xs">{t.categoria}</Badge>
      ),
    },
    {
      key: "valor",
      header: "Valor",
      cell: (t: typeof financeiroMock[0]) => (
        <span className={`font-semibold ${t.tipo === "entrada" ? "text-emerald-500" : "text-destructive"}`}>
          {t.tipo === "entrada" ? "+" : "-"}
          {formatCurrency(t.valor)}
        </span>
      ),
    },
    {
      key: "data",
      header: "Data",
      cell: (t: typeof financeiroMock[0]) => (
        <span className="text-sm text-muted-foreground">{formatDateShort(t.data)}</span>
      ),
    },
    {
      key: "forma",
      header: "Forma",
      cell: (t: typeof financeiroMock[0]) => (
        <span className="text-sm text-muted-foreground">{t.formaPagamento || "-"}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (t: typeof financeiroMock[0]) => (
        <Badge
          variant={
            t.status === "confirmado" ? "success" : t.status === "pendente" ? "warning" : "secondary"
          }
        >
          {t.status === "confirmado" ? "Confirmado" : t.status === "pendente" ? "Pendente" : "Cancelado"}
        </Badge>
      ),
    },
  ]

  return (
    <PageContainer className="space-y-6">
      <PageItem>
        <PageHeader title="Financeiro" />
      </PageItem>

      <PageItem>
        <StatsGrid columns={3}>
          <StatsCard
            title="Saldo Total"
            value={formatCurrency(saldo)}
            icon={DollarSign}
            gradient={saldo >= 0 ? "from-emerald-500/20 to-emerald-600/10" : "from-red-500/20 to-red-600/10"}
            valueColor={saldo >= 0 ? "text-emerald-500" : "text-destructive"}
          />
          <StatsCard
            title="Entradas"
            value={formatCurrency(totalEntradas)}
            icon={TrendingUp}
            gradient="from-emerald-500/20 to-emerald-600/10"
            valueColor="text-emerald-500"
          />
          <StatsCard
            title="Saídas"
            value={formatCurrency(totalSaidas)}
            icon={TrendingDown}
            gradient="from-red-500/20 to-red-600/10"
            valueColor="text-destructive"
          />
        </StatsGrid>
      </PageItem>

      <PageItem>
        <Card>
          <CardHeader>
            <CardTitle>Fluxo Financeiro</CardTitle>
            <CardDescription>Receitas vs Despesas - Últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="relative h-64 min-w-[500px]">
                <div className="absolute inset-0 flex items-end gap-2 sm:gap-4">
                  {meses.map((mes, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                      <span className="text-[10px] font-medium text-emerald-500">
                        {formatCurrency(receitas[i])}
                      </span>
                      <div
                        className="w-full max-w-[40px] rounded-t bg-gradient-to-t from-emerald-500/80 to-emerald-400/60 transition-all duration-500 hover:from-emerald-500"
                        style={{ height: `${(receitas[i] / maxValor) * 80}%` }}
                      />
                      <div
                        className="w-full max-w-[40px] rounded-t bg-gradient-to-t from-destructive/80 to-red-400/60 transition-all duration-500 hover:from-destructive"
                        style={{ height: `${(despesas[i] / maxValor) * 80}%` }}
                      />
                      <span className="text-[10px] font-medium text-destructive">
                        {formatCurrency(despesas[i])}
                      </span>
                      <span className="text-[10px] text-muted-foreground mt-1">{mes}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded bg-emerald-500" />
                Receitas
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded bg-destructive" />
                Despesas
              </div>
            </div>
          </CardContent>
        </Card>
      </PageItem>

      <PageItem>
        <SearchFilters
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Buscar transação..."
          filters={[
            {
              value: filtroTipo,
              onChange: setFiltroTipo,
              placeholder: "Tipo",
              options: [
                { value: "todos", label: "Todos" },
                { value: "entrada", label: "Entradas" },
                { value: "saida", label: "Saídas" },
              ],
            },
          ]}
        />
      </PageItem>

      <PageItem>
        <DataTable
          data={filtered}
          columns={columns}
          title="Transações"
          description={`${filtered.length} registros encontrados`}
          emptyMessage="Nenhuma transação encontrada"
          className="group"
        />
      </PageItem>

      <PageItem>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Exportar
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nova Transação
          </Button>
        </div>
      </PageItem>
    </PageContainer>
  )
}