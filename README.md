# BeltSync

Sistema de gestão completo para academias de artes marciais (Jiu-Jitsu, MMA, Muay Thai, etc.). Gerencie alunos, mensalidades, treinos e financeiro em um único lugar.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Linguagem:** TypeScript
- **UI:** React 18 + Tailwind CSS
- **Animações:** Framer Motion
- **Componentes:** Radix UI
- **Ícones:** Lucide React
- **Datas:** date-fns
- **Temas:** next-themes (dark/light mode)

## Funcionalidades

### Dashboard
- Visão geral com métricas de alunos ativos/inativos
- Gráfico de distribuição por graduação (faixas)
- Próximos vencimentos de mensalidades
- Aulas do dia com contagem de inscritos
- Top 5 alunos mais frequentes

### Gestão de Alunos
- Cadastro e listagem de alunos
- Filtro por graduação e status (ativo/inativo)
- Busca por nome ou email
- Dados: plano, frequência semanal, próximo vencimento
- Badge colorizado por graduação (Faixa Branca, Azul, Roxa, Marrom, Preta)

### Mensalidades
- Controle de pagamentos
- Status: pago, pendente, atrasado
- Histórico de vencimentos
- Busca por aluno

### Treinos e Agenda
- Lista de treinos por dia da semana
- Capacidade e inscritos por treino
- Visualização semanal

### Financeiro
- Visão geral de receitas
- Resumo mensal

### Configurações
- Planos disponíveis (Básico, Padrão, Premium)
-Customização de escola (nome, plano)

## Getting Started

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <url-do-repo>

# Acesse o diretório
cd beltsync

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O projeto estará disponível em [http://localhost:3000](http://localhost:3000).

## Estrutura do Projeto

```
src/
├── app/                    # Páginas (App Router)
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Dashboard
│   ├── alunos/             # Página de alunos
│   ├── mensalidades/       # Página de mensalidades
│   ├── treinos/            # Página de treinos
│   ├── agenda/            # Página de agenda
│   ├── financeiro/        # Página de financeiro
│   └── configuracoes/     # Página de configurações
│
├── components/             # Componentes React
│   ├── ui/                 # Componentes base (Button, Card, Badge, etc.)
│   ├── header.tsx         # Header com busca
│   ├── sidebar.tsx        # Menu lateral
│   ├── mode-toggle.tsx    # Alternador dark/light
│   └── theme-provider.tsx # Provedor de tema
│
├── hooks/                  # Custom hooks (vazio)
│
├── lib/                    # Utilitários
│   ├── data.ts            # Dados mockados
│   └── utils.ts           # Funções utilitárias
│
└── types/                 # Tipos TypeScript
```

## Scripts Disponíveis

| Comando | Descrição |
|---------|------------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria a build de produção |
| `npm run start` | Inicia o servidor de produção |
| `npm run lint` | Verifica o código com ESLint |

## Cores das Graduações

| Graduação | Cor |
|-----------|-----|
| Faixa Branca | Cinza claro |
| Faixa Azul | Azul |
| Faixa Roxa | Roxo |
| Faixa Marrom | Marrom |
| Faixa Preta | Preto (invertido no modo escuro) |
| Outras | Verde |

## Dados Mockados

O projeto utiliza dados de exemplo em `src/lib/data.ts` para demonstração. Para produção, substitua por chamadas a uma API real ou banco de dados.

## Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'feat: nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## Licença

MIT