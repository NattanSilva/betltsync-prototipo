"use client"

import * as React from "react"
import { Save, GraduationCap, Bell, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PageContainer, PageItem } from "@/components/PageContainer"
import { PageHeader } from "@/components/PageHeader"
import { IconCard } from "@/components/IconCard"
import { ThemeSelector } from "@/components/ThemeSelector"
import { FormField, FormFieldGrid, FormFieldSpan } from "@/components/FormField"
import { academiaMock } from "@/lib/data"

export default function ConfiguracoesPage() {
  return (
    <PageContainer className="space-y-6">
      <PageItem>
        <PageHeader
          title="Configurações"
          description="Gerencie as configurações da sua academia"
        />
      </PageItem>

      <PageItem>
        <IconCard icon={ GraduationCap} title="Aparência" description="Personalize o tema da interface">
          <ThemeSelector />
        </IconCard>
      </PageItem>

      <PageItem>
        <IconCard
          icon={GraduationCap}
          title="Dados da Academia"
          description="Informações gerais da sua academia"
        >
          <FormFieldGrid>
            <FormField label="Nome da Academia" defaultValue={academiaMock.nome} />
            <FormField label="Slogan" defaultValue={academiaMock.slogan} />
            <FormFieldSpan span={2}>
              <FormField label="Endereço" defaultValue={academiaMock.endereco} />
            </FormFieldSpan>
            <FormField label="Telefone" defaultValue={academiaMock.telefone} />
            <FormField label="Email" defaultValue={academiaMock.email} />
            <FormField label="Site" defaultValue={academiaMock.site} />
            <FormField label="Horário de Funcionamento" defaultValue={academiaMock.horarioFuncionamento} />
          </FormFieldGrid>
          <div className="mt-6 flex justify-end">
            <Button className="gap-2">
              <Save className="h-4 w-4" />
              Salvar Alterações
            </Button>
          </div>
        </IconCard>
      </PageItem>

      <PageItem>
        <IconCard
          icon={GraduationCap}
          title="Planos e Valores"
          description="Configure os planos de mensalidade"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { nome: "Básico", valor: "R$ 99,90", alunos: 4, cor: "from-slate-500/20 to-slate-600/10" },
              { nome: "Padrão", valor: "R$ 149,90", alunos: 3, cor: "from-blue-500/20 to-blue-600/10" },
              { nome: "Premium", valor: "R$ 199,90", alunos: 5, cor: "from-primary/20 to-primary/10" },
            ].map((plano, i) => (
              <div
                key={i}
                className={`relative rounded-xl border border-border/50 p-5 bg-gradient-to-br ${plano.cor}`}
              >
                <Badge variant={i === 2 ? "default" : "outline"} className="mb-3">
                  {plano.nome}
                </Badge>
                <p className="text-2xl font-bold mb-1">{plano.valor}</p>
                <p className="text-xs text-muted-foreground">/{plano.alunos} alunos ativos</p>
              </div>
            ))}
          </div>
        </IconCard>
      </PageItem>

      <div className="grid gap-6 lg:grid-cols-2">
        <PageItem>
          <IconCard
            icon={Bell}
            title="Notificações"
            description="Configure os alertas do sistema"
          >
            <div className="space-y-4">
              {[
                "Mensalidades em atraso",
                "Aniversários de alunos",
                "Novos cadastros",
                "Eventos próximos",
                "Relatórios semanais",
              ].map((item, i) => (
                <label key={i} className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm">{item}</span>
                  <div
                    className={`h-6 w-11 rounded-full transition-colors duration-200 ${
                      i < 3 ? "bg-primary" : "bg-muted"
                    } relative cursor-pointer`}
                  >
                    <div
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                        i < 3 ? "translate-x-[22px]" : "translate-x-0.5"
                      }`}
                    />
                  </div>
                </label>
              ))}
            </div>
          </IconCard>
        </PageItem>

        <PageItem>
          <IconCard
            icon={Shield}
            title="Segurança"
            description="Gerencie acessos e permissões"
          >
            <div className="space-y-4">
              <FormField label="Senha Atual" type="password" defaultValue="••••••••" />
              <FormField label="Nova Senha" type="password" placeholder="Digite a nova senha" />
              <FormField label="Confirmar Nova Senha" type="password" placeholder="Confirme a nova senha" />
              <Button variant="outline" className="w-full">Atualizar Senha</Button>
            </div>
          </IconCard>
        </PageItem>
      </div>
    </PageContainer>
  )
}