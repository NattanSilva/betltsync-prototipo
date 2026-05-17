"use client"

import * as React from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PageContainer, PageItem } from "@/components/PageContainer"
import { PageHeader } from "@/components/PageHeader"
import { SearchFilters } from "@/components/SearchFilters"
import { DataTable } from "@/components/DataTable"
import { BeltBadge } from "@/components/BeltBadge"
import { alunosMock, getIniciais, formatCurrency, formatDateShort } from "@/lib/data"

export default function AlunosPage() {
  const [search, setSearch] = React.useState("")
  const [filtroGraduacao, setFiltroGraduacao] = React.useState("todas")
  const [filtroStatus, setFiltroStatus] = React.useState("todos")

  const filtered = alunosMock.filter((aluno) => {
    const matchSearch = aluno.nome.toLowerCase().includes(search.toLowerCase()) || aluno.email.toLowerCase().includes(search.toLowerCase())
    const matchGrad = filtroGraduacao === "todas" || aluno.graduacao === filtroGraduacao
    const matchStatus = filtroStatus === "todos" || (filtroStatus === "ativo" && aluno.ativo) || (filtroStatus === "inativo" && !aluno.ativo)
    return matchSearch && matchGrad && matchStatus
  })

  const graduacoes = [...new Set(alunosMock.map((a) => a.graduacao))]

  const columns = [
    {
      key: "aluno",
      header: "Aluno",
      width: "250px",
      cell: (aluno: typeof alunosMock[0]) => (
        <div className="flex items-center gap-3">
          <Avatar fallback={getIniciais(aluno.nome)} size="md" />
          <div>
            <p className="font-medium">{aluno.nome}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {aluno.email}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "graduacao",
      header: "Graduação",
      cell: (aluno: typeof alunosMock[0]) => <BeltBadge graduacao={aluno.graduacao} />,
    },
    {
      key: "plano",
      header: "Plano",
      cell: (aluno: typeof alunosMock[0]) => <span className="font-medium">{aluno.plano}</span>,
    },
    {
      key: "valor",
      header: "Valor",
      cell: (aluno: typeof alunosMock[0]) => <span className="font-semibold">{formatCurrency(aluno.valorPlano)}</span>,
    },
    {
      key: "frequencia",
      header: "Frequência",
      cell: (aluno: typeof alunosMock[0]) => (
        <div className="flex items-center gap-2">
          <span className="font-medium">{aluno.frequenciaSemanal}</span>
          <span className="text-xs text-muted-foreground">x/sem</span>
        </div>
      ),
    },
    {
      key: "vencimento",
      header: "Vencimento",
      cell: (aluno: typeof alunosMock[0]) => (
        <span className="text-sm text-muted-foreground">{formatDateShort(aluno.proximoVencimento)}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (aluno: typeof alunosMock[0]) => (
        <Badge variant={aluno.ativo ? "success" : "secondary"}>
          {aluno.ativo ? "Ativo" : "Inativo"}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "",
      width: "50px",
      cell: () => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
              ...
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Ver Perfil</DropdownMenuItem>
            <DropdownMenuItem>Editar</DropdownMenuItem>
            <DropdownMenuItem>Registrar Pagamento</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">Desativar</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  return (
    <PageContainer className="space-y-6">
      <PageItem>
        <PageHeader
          title="Alunos"
          description={`${alunosMock.filter((a) => a.ativo).length} ativos • ${alunosMock.length} total`}
          action={{ label: "Novo Aluno", onClick: () => {}, icon: Plus }}
        />
      </PageItem>

      <PageItem>
        <SearchFilters
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Buscar por nome ou email..."
          filters={[
            {
              value: filtroGraduacao,
              onChange: setFiltroGraduacao,
              placeholder: "Graduação",
              options: [
                { value: "todas", label: "Todas" },
                ...graduacoes.map((g) => ({ value: g, label: g })),
              ],
            },
            {
              value: filtroStatus,
              onChange: setFiltroStatus,
              placeholder: "Status",
              options: [
                { value: "todos", label: "Todos" },
                { value: "ativo", label: "Ativo" },
                { value: "inativo", label: "Inativo" },
              ],
            },
          ]}
        />
      </PageItem>

      <PageItem>
        <DataTable
          data={filtered}
          columns={columns}
          emptyMessage="Nenhum aluno encontrado"
          className="group"
        />
      </PageItem>
    </PageContainer>
  )
}