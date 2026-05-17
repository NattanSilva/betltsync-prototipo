"use client"

import * as React from "react"
import { CreditCard, Clock, AlertCircle, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { PageContainer, PageItem } from "@/components/PageContainer"
import { PageHeader } from "@/components/PageHeader"
import { StatsCard, StatsGrid } from "@/components/StatsCard"
import { SearchFilters } from "@/components/SearchFilters"
import { DataTable } from "@/components/DataTable"
import { mensalidadesMock, getIniciais, getStatusMensalidade, formatCurrency, formatDateShort } from "@/lib/data"

export default function MensalidadesPage() {
  const [search, setSearch] = React.useState("")
  const [filtroStatus, setFiltroStatus] = React.useState("todos")

  const totalPago = mensalidadesMock.filter((m) => m.status === "pago").reduce((acc, m) => acc + m.valor, 0)
  const totalPendente = mensalidadesMock.filter((m) => m.status === "pendente" || m.status === "atrasado").reduce((acc, m) => acc + m.valor, 0)
  const atrasadosCount = mensalidadesMock.filter((m) => m.status === "atrasado").length
  const atrasadosValue = mensalidadesMock.filter((m) => m.status === "atrasado").reduce((acc, m) => acc + m.valor, 0)
  const taxaAdimplencia = ((mensalidadesMock.filter((m) => m.status === "pago").length / mensalidadesMock.length) * 100).toFixed(0)

  const filtered = mensalidadesMock.filter((m) => {
    const matchSearch = m.alunoNome.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filtroStatus === "todos" || m.status === filtroStatus
    return matchSearch && matchStatus
  })

  const columns = [
    {
      key: "aluno",
      header: "Aluno",
      cell: (m: typeof mensalidadesMock[0]) => (
        <div className="flex items-center gap-3">
          <Avatar fallback={getIniciais(m.alunoNome)} size="sm" />
          <span className="font-medium">{m.alunoNome}</span>
        </div>
      ),
    },
    {
      key: "referencia",
      header: "Referência",
      cell: (m: typeof mensalidadesMock[0]) => (
        <span className="text-sm">{String(m.mes).padStart(2, "0")}/{m.ano}</span>
      ),
    },
    {
      key: "valor",
      header: "Valor",
      cell: (m: typeof mensalidadesMock[0]) => <span className="font-semibold">{formatCurrency(m.valor)}</span>,
    },
    {
      key: "vencimento",
      header: "Vencimento",
      cell: (m: typeof mensalidadesMock[0]) => (
        <span className="text-sm text-muted-foreground">{formatDateShort(m.dataVencimento)}</span>
      ),
    },
    {
      key: "pagamento",
      header: "Pagamento",
      cell: (m: typeof mensalidadesMock[0]) => (
        <span className="text-sm text-muted-foreground">
          {m.dataPagamento ? formatDateShort(m.dataPagamento) : "-"}
        </span>
      ),
    },
    {
      key: "forma",
      header: "Forma",
      cell: (m: typeof mensalidadesMock[0]) => (
        <span className="text-sm text-muted-foreground">{m.formaPagamento || "-"}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (m: typeof mensalidadesMock[0]) => {
        const status = getStatusMensalidade(m.status)
        return (
          <div className="flex items-center gap-1.5">
            {m.status === "pago" && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
            {m.status === "pendente" && <Clock className="h-4 w-4 text-amber-500" />}
            {m.status === "atrasado" && <AlertCircle className="h-4 w-4 text-destructive" />}
            {m.status === "cancelado" && <AlertCircle className="h-4 w-4 text-muted-foreground" />}
            <Badge variant={status.variant}>{status.label}</Badge>
          </div>
        )
      },
    },
  ]

  return (
    <PageContainer className="space-y-6">
      <PageItem>
        <PageHeader title="Mensalidades" />
      </PageItem>

      <PageItem>
        <StatsGrid columns={4}>
          <StatsCard
            title="Total Recebido"
            value={formatCurrency(totalPago)}
            icon={CreditCard}
            change="+5%"
            up={true}
            gradient="from-emerald-500/20 to-emerald-600/10"
          />
          <StatsCard
            title="Pendente"
            value={formatCurrency(totalPendente)}
            icon={Clock}
            change={`${mensalidadesMock.filter((m) => m.status === "pendente").length} boletos`}
            up={false}
            gradient="from-amber-500/20 to-amber-600/10"
          />
          <StatsCard
            title="Atrasados"
            value={atrasadosCount.toString()}
            icon={AlertCircle}
            change={`R$ ${atrasadosValue.toFixed(2)}`}
            up={false}
            gradient="from-red-500/20 to-red-600/10"
          />
          <StatsCard
            title="Taxa de Adimplência"
            value={`${taxaAdimplencia}%`}
            icon={CheckCircle2}
            change="+2%"
            up={true}
            gradient="from-blue-500/20 to-blue-600/10"
          />
        </StatsGrid>
      </PageItem>

      <PageItem>
        <SearchFilters
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Buscar por aluno..."
          filters={[
            {
              value: filtroStatus,
              onChange: setFiltroStatus,
              placeholder: "Status",
              options: [
                { value: "todos", label: "Todos" },
                { value: "pago", label: "Pago" },
                { value: "pendente", label: "Pendente" },
                { value: "atrasado", label: "Atrasado" },
                { value: "cancelado", label: "Cancelado" },
              ],
            },
          ]}
        />
      </PageItem>

      <PageItem>
        <DataTable
          data={filtered}
          columns={columns}
          emptyMessage="Nenhuma mensalidade encontrada"
          className="group"
        />
      </PageItem>
    </PageContainer>
  )
}