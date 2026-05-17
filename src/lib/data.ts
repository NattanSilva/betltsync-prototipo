export { formatCurrency, formatDate, formatDateShort } from "./utils"

export interface Aluno {
  id: string
  nome: string
  email: string
  telefone: string
  graduacao: string
  foto: string
  dataCadastro: Date
  ativo: boolean
  plano: string
  valorPlano: number
  ultimoPagamento: Date | null
  proximoVencimento: Date
  frequenciaSemanal: number
  totalAulas: number
}

export interface Mensalidade {
  id: string
  alunoId: string
  alunoNome: string
  mes: number
  ano: number
  valor: number
  status: "pago" | "pendente" | "atrasado" | "cancelado"
  dataPagamento: Date | null
  dataVencimento: Date
  formaPagamento: string | null
}

export interface Treino {
  id: string
  titulo: string
  descricao: string
  nivel: "iniciante" | "intermediario" | "avancado" | "competicao"
  instrutor: string
  horario: string
  duracao: number
  diaSemana: number
  capacidade: number
  inscritos: number
  cor: string
}

export interface EventoAgenda {
  id: string
  titulo: string
  descricao: string
  data: Date
  horarioInicio: string
  horarioFim: string
  tipo: "aula" | "evento" | "torneio" | "reuniao"
  instrutor: string
  local: string
}

export interface TransacaoFinanceira {
  id: string
  descricao: string
  tipo: "entrada" | "saida"
  categoria: string
  valor: number
  data: Date
  status: "confirmado" | "pendente" | "cancelado"
  formaPagamento: string | null
  observacao: string | null
}

export interface Academia {
  nome: string
  slogan: string
  endereco: string
  telefone: string
  email: string
  site: string
  horarioFuncionamento: string
  cores: {
    primary: string
    secondary: string
  }
}

export const academiaMock: Academia = {
  nome: "Beltsync Jiujitsu",
  slogan: "Arte suave, disciplina forte",
  endereco: "Rua das Gracas, 123 - Centro, Sao Paulo - SP",
  telefone: "(11) 99999-8888",
  email: "contato@beltsyncjiujitsu.com.br",
  site: "www.beltsyncjiujitsu.com.br",
  horarioFuncionamento: "Seg a Sex: 06:00 - 22:00 | Sab: 08:00 - 18:00",
  cores: {
    primary: "#D91A3C",
    secondary: "#1A1A2E",
  },
}

export const alunosMock: Aluno[] = [
  {
    id: "1",
    nome: "Carlos Silva",
    email: "carlos.silva@email.com",
    telefone: "(11) 91234-5678",
    graduacao: "Faixa Preta",
    foto: "",
    dataCadastro: new Date("2023-01-15"),
    ativo: true,
    plano: "Premium",
    valorPlano: 199.9,
    ultimoPagamento: new Date("2026-05-01"),
    proximoVencimento: new Date("2026-06-01"),
    frequenciaSemanal: 5,
    totalAulas: 340,
  },
  {
    id: "2",
    nome: "Ana Oliveira",
    email: "ana.oliveira@email.com",
    telefone: "(11) 92345-6789",
    graduacao: "Faixa Azul",
    foto: "",
    dataCadastro: new Date("2023-03-20"),
    ativo: true,
    plano: "Padrao",
    valorPlano: 149.9,
    ultimoPagamento: new Date("2026-04-28"),
    proximoVencimento: new Date("2026-05-28"),
    frequenciaSemanal: 3,
    totalAulas: 210,
  },
  {
    id: "3",
    nome: "Rafael Santos",
    email: "rafael.santos@email.com",
    telefone: "(11) 93456-7890",
    graduacao: "Faixa Roxa",
    foto: "",
    dataCadastro: new Date("2022-06-10"),
    ativo: true,
    plano: "Premium",
    valorPlano: 199.9,
    ultimoPagamento: new Date("2026-05-05"),
    proximoVencimento: new Date("2026-06-05"),
    frequenciaSemanal: 6,
    totalAulas: 480,
  },
  {
    id: "4",
    nome: "Juliana Costa",
    email: "juliana.costa@email.com",
    telefone: "(11) 94567-8901",
    graduacao: "Faixa Amarela",
    foto: "",
    dataCadastro: new Date("2024-09-01"),
    ativo: true,
    plano: "Basico",
    valorPlano: 99.9,
    ultimoPagamento: new Date("2026-04-15"),
    proximoVencimento: new Date("2026-05-15"),
    frequenciaSemanal: 2,
    totalAulas: 60,
  },
  {
    id: "5",
    nome: "Lucas Ferreira",
    email: "lucas.ferreira@email.com",
    telefone: "(11) 95678-9012",
    graduacao: "Faixa Marrom",
    foto: "",
    dataCadastro: new Date("2022-01-05"),
    ativo: true,
    plano: "Premium",
    valorPlano: 199.9,
    ultimoPagamento: new Date("2026-05-10"),
    proximoVencimento: new Date("2026-06-10"),
    frequenciaSemanal: 5,
    totalAulas: 520,
  },
  {
    id: "6",
    nome: "Marina Alves",
    email: "marina.alves@email.com",
    telefone: "(11) 96789-0123",
    graduacao: "Faixa Branca",
    foto: "",
    dataCadastro: new Date("2025-11-20"),
    ativo: true,
    plano: "Padrao",
    valorPlano: 149.9,
    ultimoPagamento: new Date("2026-05-02"),
    proximoVencimento: new Date("2026-06-02"),
    frequenciaSemanal: 3,
    totalAulas: 25,
  },
  {
    id: "7",
    nome: "Pedro Barbosa",
    email: "pedro.barbosa@email.com",
    telefone: "(11) 97890-1234",
    graduacao: "Faixa Verde",
    foto: "",
    dataCadastro: new Date("2023-08-14"),
    ativo: false,
    plano: "Basico",
    valorPlano: 99.9,
    ultimoPagamento: null,
    proximoVencimento: new Date("2026-03-14"),
    frequenciaSemanal: 0,
    totalAulas: 95,
  },
  {
    id: "8",
    nome: "Bruno Carvalho",
    email: "bruno.carvalho@email.com",
    telefone: "(11) 98901-2345",
    graduacao: "Faixa Azul",
    foto: "",
    dataCadastro: new Date("2024-02-10"),
    ativo: true,
    plano: "Padrao",
    valorPlano: 149.9,
    ultimoPagamento: new Date("2026-04-20"),
    proximoVencimento: new Date("2026-05-20"),
    frequenciaSemanal: 4,
    totalAulas: 130,
  },
  {
    id: "9",
    nome: "Camila Rocha",
    email: "camila.rocha@email.com",
    telefone: "(11) 99012-3456",
    graduacao: "Faixa Roxa",
    foto: "",
    dataCadastro: new Date("2023-05-22"),
    ativo: true,
    plano: "Premium",
    valorPlano: 199.9,
    ultimoPagamento: new Date("2026-05-08"),
    proximoVencimento: new Date("2026-06-08"),
    frequenciaSemanal: 5,
    totalAulas: 290,
  },
  {
    id: "10",
    nome: "Diego Martins",
    email: "diego.martins@email.com",
    telefone: "(11) 90123-4567",
    graduacao: "Faixa Branca",
    foto: "",
    dataCadastro: new Date("2025-12-01"),
    ativo: true,
    plano: "Basico",
    valorPlano: 99.9,
    ultimoPagamento: new Date("2026-05-01"),
    proximoVencimento: new Date("2026-06-01"),
    frequenciaSemanal: 2,
    totalAulas: 18,
  },
  {
    id: "11",
    nome: "Fernanda Lima",
    email: "fernanda.lima@email.com",
    telefone: "(11) 91234-0987",
    graduacao: "Faixa Amarela",
    foto: "",
    dataCadastro: new Date("2024-07-03"),
    ativo: true,
    plano: "Padrao",
    valorPlano: 149.9,
    ultimoPagamento: new Date("2026-04-25"),
    proximoVencimento: new Date("2026-05-25"),
    frequenciaSemanal: 3,
    totalAulas: 85,
  },
  {
    id: "12",
    nome: "Gabriel Torres",
    email: "gabriel.torres@email.com",
    telefone: "(11) 92345-0987",
    graduacao: "Faixa Marrom",
    foto: "",
    dataCadastro: new Date("2021-11-30"),
    ativo: true,
    plano: "Premium",
    valorPlano: 199.9,
    ultimoPagamento: new Date("2026-05-12"),
    proximoVencimento: new Date("2026-06-12"),
    frequenciaSemanal: 6,
    totalAulas: 610,
  },
]

export const mensalidadesMock: Mensalidade[] = [
  { id: "m1", alunoId: "1", alunoNome: "Carlos Silva", mes: 5, ano: 2026, valor: 199.9, status: "pago", dataPagamento: new Date("2026-05-01"), dataVencimento: new Date("2026-06-01"), formaPagamento: "Pix" },
  { id: "m2", alunoId: "2", alunoNome: "Ana Oliveira", mes: 5, ano: 2026, valor: 149.9, status: "pago", dataPagamento: new Date("2026-04-28"), dataVencimento: new Date("2026-05-28"), formaPagamento: "Cartao Credito" },
  { id: "m3", alunoId: "3", alunoNome: "Rafael Santos", mes: 5, ano: 2026, valor: 199.9, status: "pago", dataPagamento: new Date("2026-05-05"), dataVencimento: new Date("2026-06-05"), formaPagamento: "Pix" },
  { id: "m4", alunoId: "4", alunoNome: "Juliana Costa", mes: 5, ano: 2026, valor: 99.9, status: "pendente", dataPagamento: null, dataVencimento: new Date("2026-05-15"), formaPagamento: null },
  { id: "m5", alunoId: "5", alunoNome: "Lucas Ferreira", mes: 5, ano: 2026, valor: 199.9, status: "pago", dataPagamento: new Date("2026-05-10"), dataVencimento: new Date("2026-06-10"), formaPagamento: "Boleto" },
  { id: "m6", alunoId: "6", alunoNome: "Marina Alves", mes: 5, ano: 2026, valor: 149.9, status: "pago", dataPagamento: new Date("2026-05-02"), dataVencimento: new Date("2026-06-02"), formaPagamento: "Pix" },
  { id: "m7", alunoId: "7", alunoNome: "Pedro Barbosa", mes: 4, ano: 2026, valor: 99.9, status: "atrasado", dataPagamento: null, dataVencimento: new Date("2026-04-14"), formaPagamento: null },
  { id: "m8", alunoId: "8", alunoNome: "Bruno Carvalho", mes: 5, ano: 2026, valor: 149.9, status: "pendente", dataPagamento: null, dataVencimento: new Date("2026-05-20"), formaPagamento: null },
  { id: "m9", alunoId: "9", alunoNome: "Camila Rocha", mes: 5, ano: 2026, valor: 199.9, status: "pago", dataPagamento: new Date("2026-05-08"), dataVencimento: new Date("2026-06-08"), formaPagamento: "Cartao Credito" },
  { id: "m10", alunoId: "10", alunoNome: "Diego Martins", mes: 5, ano: 2026, valor: 99.9, status: "pago", dataPagamento: new Date("2026-05-01"), dataVencimento: new Date("2026-06-01"), formaPagamento: "Pix" },
  { id: "m11", alunoId: "11", alunoNome: "Fernanda Lima", mes: 5, ano: 2026, valor: 149.9, status: "pendente", dataPagamento: null, dataVencimento: new Date("2026-05-25"), formaPagamento: null },
  { id: "m12", alunoId: "12", alunoNome: "Gabriel Torres", mes: 5, ano: 2026, valor: 199.9, status: "pago", dataPagamento: new Date("2026-05-12"), dataVencimento: new Date("2026-06-12"), formaPagamento: "Pix" },
  { id: "m13", alunoId: "1", alunoNome: "Carlos Silva", mes: 4, ano: 2026, valor: 199.9, status: "pago", dataPagamento: new Date("2026-04-01"), dataVencimento: new Date("2026-05-01"), formaPagamento: "Pix" },
  { id: "m14", alunoId: "2", alunoNome: "Ana Oliveira", mes: 4, ano: 2026, valor: 149.9, status: "pago", dataPagamento: new Date("2026-03-28"), dataVencimento: new Date("2026-04-28"), formaPagamento: "Cartao Credito" },
  { id: "m15", alunoId: "3", alunoNome: "Rafael Santos", mes: 4, ano: 2026, valor: 199.9, status: "pago", dataPagamento: new Date("2026-04-05"), dataVencimento: new Date("2026-05-05"), formaPagamento: "Boleto" },
  { id: "m16", alunoId: "8", alunoNome: "Bruno Carvalho", mes: 4, ano: 2026, valor: 149.9, status: "atrasado", dataPagamento: null, dataVencimento: new Date("2026-04-20"), formaPagamento: null },
  { id: "m17", alunoId: "9", alunoNome: "Camila Rocha", mes: 4, ano: 2026, valor: 199.9, status: "pago", dataPagamento: new Date("2026-04-08"), dataVencimento: new Date("2026-05-08"), formaPagamento: "Pix" },
  { id: "m18", alunoId: "4", alunoNome: "Juliana Costa", mes: 3, ano: 2026, valor: 99.9, status: "atrasado", dataPagamento: null, dataVencimento: new Date("2026-03-15"), formaPagamento: null },
]

export const treinosMock: Treino[] = [
  { id: "t1", titulo: "Jiu-Jitsu Basico", descricao: "Fundamentos do Jiu-Jitsu para iniciantes. Aprenda as posicoes base, escapes e finalizacoes simples.", nivel: "iniciante", instrutor: "Prof. Ricardo", horario: "07:00", duracao: 60, diaSemana: 1, capacidade: 30, inscritos: 22, cor: "emerald" },
  { id: "t2", titulo: "Jiu-Jitsu Basico", descricao: "Fundamentos do Jiu-Jitsu para iniciantes.", nivel: "iniciante", instrutor: "Prof. Ricardo", horario: "07:00", duracao: 60, diaSemana: 3, capacidade: 30, inscritos: 18, cor: "emerald" },
  { id: "t3", titulo: "Jiu-Jitsu Basico", descricao: "Fundamentos do Jiu-Jitsu para iniciantes.", nivel: "iniciante", instrutor: "Prof. Ricardo", horario: "07:00", duracao: 60, diaSemana: 5, capacidade: 30, inscritos: 25, cor: "emerald" },
  { id: "t4", titulo: "Jiu-Jitsu Intermediario", descricao: "Aperfeicoamento de tecnicas e combinacoes para alunos de faixa azul e roxa.", nivel: "intermediario", instrutor: "Prof. Marcos", horario: "09:00", duracao: 90, diaSemana: 2, capacidade: 25, inscritos: 18, cor: "blue" },
  { id: "t5", titulo: "Jiu-Jitsu Intermediario", descricao: "Aperfeicoamento de tecnicas e combinacoes.", nivel: "intermediario", instrutor: "Prof. Marcos", horario: "09:00", duracao: 90, diaSemana: 4, capacidade: 25, inscritos: 20, cor: "blue" },
  { id: "t6", titulo: "Jiu-Jitsu Avancado", descricao: "Tecnicas avancadas, estrategia de luta e posicionamento para faixas marrom e preta.", nivel: "avancado", instrutor: "Prof. Carlos (Master)", horario: "11:00", duracao: 90, diaSemana: 1, capacidade: 20, inscritos: 14, cor: "purple" },
  { id: "t7", titulo: "Jiu-Jitsu Avancado", descricao: "Tecnicas avancadas e estrategia.", nivel: "avancado", instrutor: "Prof. Carlos (Master)", horario: "11:00", duracao: 90, diaSemana: 3, capacidade: 20, inscritos: 16, cor: "purple" },
  { id: "t8", titulo: "Jiu-Jitsu Avancado", descricao: "Tecnicas avancadas e estrategia.", nivel: "avancado", instrutor: "Prof. Carlos (Master)", horario: "11:00", duracao: 90, diaSemana: 5, capacidade: 20, inscritos: 12, cor: "purple" },
  { id: "t9", titulo: "Treino de Competicao", descricao: "Preparacao intensiva para competicoes com drilling, rolling e simulacao de combate.", nivel: "competicao", instrutor: "Prof. Carlos (Master)", horario: "16:00", duracao: 120, diaSemana: 2, capacidade: 15, inscritos: 10, cor: "rose" },
  { id: "t10", titulo: "Treino de Competicao", descricao: "Preparacao intensiva para competicoes.", nivel: "competicao", instrutor: "Prof. Carlos (Master)", horario: "16:00", duracao: 120, diaSemana: 4, capacidade: 15, inscritos: 11, cor: "rose" },
  { id: "t11", titulo: "Jiu-Jitsu para Mulheres", descricao: "Aula exclusiva para mulheres, todas as graduacoes bem-vindas.", nivel: "iniciante", instrutor: "Prof. Ana", horario: "18:00", duracao: 60, diaSemana: 2, capacidade: 25, inscritos: 15, cor: "pink" },
  { id: "t12", titulo: "Jiu-Jitsu para Mulheres", descricao: "Aula exclusiva para mulheres.", nivel: "iniciante", instrutor: "Prof. Ana", horario: "18:00", duracao: 60, diaSemana: 5, capacidade: 25, inscritos: 17, cor: "pink" },
  { id: "t13", titulo: "No Gi (Sem Kimono)", descricao: "Treino sem kimono focado em grappling e wrestling para Jiu-Jitsu.", nivel: "intermediario", instrutor: "Prof. Marcos", horario: "19:00", duracao: 90, diaSemana: 1, capacidade: 25, inscritos: 21, cor: "amber" },
  { id: "t14", titulo: "No Gi (Sem Kimono)", descricao: "Treino sem kimono.", nivel: "intermediario", instrutor: "Prof. Marcos", horario: "19:00", duracao: 90, diaSemana: 3, capacidade: 25, inscritos: 19, cor: "amber" },
  { id: "t15", titulo: "Open Mats (Livre)", descricao: "Horario livre para treino aberto com supervisao. Role a vontade!", nivel: "avancado", instrutor: "Supervisao", horario: "20:00", duracao: 60, diaSemana: 6, capacidade: 30, inscritos: 8, cor: "cyan" },
]

export const eventosMock: EventoAgenda[] = [
  { id: "e1", titulo: "Aula Regular - Basico", descricao: "Aula de fundamentos do Jiu-Jitsu", data: new Date("2026-05-16"), horarioInicio: "07:00", horarioFim: "08:00", tipo: "aula", instrutor: "Prof. Ricardo", local: "Dojo Principal" },
  { id: "e2", titulo: "Aula Regular - Avancado", descricao: "Aula de tecnicas avancadas", data: new Date("2026-05-16"), horarioInicio: "11:00", horarioFim: "12:30", tipo: "aula", instrutor: "Prof. Carlos (Master)", local: "Dojo Principal" },
  { id: "e3", titulo: "Aula Regular - No Gi", descricao: "Treino sem kimono", data: new Date("2026-05-16"), horarioInicio: "19:00", horarioFim: "20:30", tipo: "aula", instrutor: "Prof. Marcos", local: "Dojo Principal" },
  { id: "e4", titulo: "Palestra: Nutricao Esportiva", descricao: "Palestra sobre nutricao para atletas de Jiu-Jitsu com a nutricionista convidada", data: new Date("2026-05-17"), horarioInicio: "10:00", horarioFim: "11:30", tipo: "evento", instrutor: "Nutricionista Carla", local: "Auditorio" },
  { id: "e5", titulo: "Aula Regular - Intermediario", descricao: "Aula de aperfeicoamento", data: new Date("2026-05-18"), horarioInicio: "09:00", horarioFim: "10:30", tipo: "aula", instrutor: "Prof. Marcos", local: "Dojo Principal" },
  { id: "e6", titulo: "Aula Regular - Competicao", descricao: "Treino de competicoes", data: new Date("2026-05-18"), horarioInicio: "16:00", horarioFim: "18:00", tipo: "aula", instrutor: "Prof. Carlos (Master)", local: "Dojo Principal" },
  { id: "e7", titulo: "Torneio Interno BeltSync", descricao: "Torneio interno entre alunos da academia. Inscricoes abertas!", data: new Date("2026-05-24"), horarioInicio: "08:00", horarioFim: "18:00", tipo: "torneio", instrutor: "Todos os professores", local: "Ginasio Esportivo" },
  { id: "e8", titulo: "Reuniao de Professores", descricao: "Reuniao mensal para alinhamento pedagogico", data: new Date("2026-05-20"), horarioInicio: "14:00", horarioFim: "15:00", tipo: "reuniao", instrutor: "Diretoria", local: "Sala de Reunioes" },
  { id: "e9", titulo: "Aula Experimental", descricao: "Aula gratuita para novos alunos", data: new Date("2026-05-17"), horarioInicio: "09:00", horarioFim: "10:00", tipo: "evento", instrutor: "Prof. Ricardo", local: "Dojo Principal" },
  { id: "e10", titulo: "Open Mats Sabado", descricao: "Treino livre aberto para todos os niveis", data: new Date("2026-05-17"), horarioInicio: "08:00", horarioFim: "09:00", tipo: "aula", instrutor: "Supervisao", local: "Dojo Principal" },
  { id: "e11", titulo: "Aula Regular - Mulheres", descricao: "Aula exclusiva para mulheres", data: new Date("2026-05-19"), horarioInicio: "18:00", horarioFim: "19:00", tipo: "aula", instrutor: "Prof. Ana", local: "Dojo Secundario" },
  { id: "e12", titulo: "Campeonato Estadual", descricao: "Campeonato Estadual de Jiu-Jitsu", data: new Date("2026-06-06"), horarioInicio: "07:00", horarioFim: "20:00", tipo: "torneio", instrutor: "Equipe BeltSync", local: "Ginasio do Ibirapuera" },
]

export const financeiroMock: TransacaoFinanceira[] = [
  { id: "f1", descricao: "Mensalidade Carlos Silva - Mai/26", tipo: "entrada", categoria: "Mensalidade", valor: 199.9, data: new Date("2026-05-01"), status: "confirmado", formaPagamento: "Pix", observacao: null },
  { id: "f2", descricao: "Mensalidade Ana Oliveira - Mai/26", tipo: "entrada", categoria: "Mensalidade", valor: 149.9, data: new Date("2026-04-28"), status: "confirmado", formaPagamento: "Cartao Credito", observacao: null },
  { id: "f3", descricao: "Mensalidade Rafael Santos - Mai/26", tipo: "entrada", categoria: "Mensalidade", valor: 199.9, data: new Date("2026-05-05"), status: "confirmado", formaPagamento: "Pix", observacao: null },
  { id: "f4", descricao: "Mensalidade Lucas Ferreira - Mai/26", tipo: "entrada", categoria: "Mensalidade", valor: 199.9, data: new Date("2026-05-10"), status: "confirmado", formaPagamento: "Boleto", observacao: null },
  { id: "f5", descricao: "Mensalidade Marina Alves - Mai/26", tipo: "entrada", categoria: "Mensalidade", valor: 149.9, data: new Date("2026-05-02"), status: "confirmado", formaPagamento: "Pix", observacao: null },
  { id: "f6", descricao: "Mensalidade Camila Rocha - Mai/26", tipo: "entrada", categoria: "Mensalidade", valor: 199.9, data: new Date("2026-05-08"), status: "confirmado", formaPagamento: "Cartao Credito", observacao: null },
  { id: "f7", descricao: "Mensalidade Diego Martins - Mai/26", tipo: "entrada", categoria: "Mensalidade", valor: 99.9, data: new Date("2026-05-01"), status: "confirmado", formaPagamento: "Pix", observacao: null },
  { id: "f8", descricao: "Mensalidade Gabriel Torres - Mai/26", tipo: "entrada", categoria: "Mensalidade", valor: 199.9, data: new Date("2026-05-12"), status: "confirmado", formaPagamento: "Pix", observacao: null },
  { id: "f9", descricao: "Pagamento Aluguel - Mai/26", tipo: "saida", categoria: "Aluguel", valor: 5000.0, data: new Date("2026-05-05"), status: "confirmado", formaPagamento: "Boleto", observacao: "Aluguel do espaco" },
  { id: "f10", descricao: "Pagamento Energia - Mai/26", tipo: "saida", categoria: "Utilidades", valor: 850.0, data: new Date("2026-05-08"), status: "confirmado", formaPagamento: "Boleto", observacao: "Conta de luz" },
  { id: "f11", descricao: "Pagamento Agua - Mai/26", tipo: "saida", categoria: "Utilidades", valor: 320.0, data: new Date("2026-05-10"), status: "confirmado", formaPagamento: "Boleto", observacao: "Conta de agua" },
  { id: "f12", descricao: "Salario Professores - Mai/26", tipo: "saida", categoria: "Salarios", valor: 12000.0, data: new Date("2026-05-05"), status: "confirmado", formaPagamento: "Transferencia", observacao: "Folha de pagamento" },
  { id: "f13", descricao: "Material de Limpeza", tipo: "saida", categoria: "Suprimentos", valor: 245.0, data: new Date("2026-05-12"), status: "confirmado", formaPagamento: "Pix", observacao: "Produtos de limpeza" },
  { id: "f14", descricao: "Manutencao Tatame", tipo: "saida", categoria: "Manutencao", valor: 1800.0, data: new Date("2026-05-03"), status: "pendente", formaPagamento: null, observacao: "Reparo no tatame" },
  { id: "f15", descricao: "Venda de Kimono", tipo: "entrada", categoria: "Produtos", valor: 350.0, data: new Date("2026-05-11"), status: "confirmado", formaPagamento: "Pix", observacao: "Kimono tamanho A2" },
  { id: "f16", descricao: "Mensalidade Juliana Costa - Mai/26", tipo: "entrada", categoria: "Mensalidade", valor: 99.9, data: new Date("2026-04-15"), status: "pendente", formaPagamento: null, observacao: "Aguardando pagamento" },
  { id: "f17", descricao: "Mensalidade Bruno Carvalho - Mai/26", tipo: "entrada", categoria: "Mensalidade", valor: 149.9, data: new Date("2026-04-20"), status: "pendente", formaPagamento: null, observacao: "Aguardando pagamento" },
  { id: "f18", descricao: "Internet / Telefone", tipo: "saida", categoria: "Utilidades", valor: 290.0, data: new Date("2026-05-15"), status: "confirmado", formaPagamento: "Boleto", observacao: "Plano empresarial" },
  { id: "f19", descricao: "Marketing Digital", tipo: "saida", categoria: "Marketing", valor: 1200.0, data: new Date("2026-05-02"), status: "confirmado", formaPagamento: "Cartao Credito", observacao: "Anuncios Instagram e Google" },
  { id: "f20", descricao: "Venda de Camisetas (5 unid)", tipo: "entrada", categoria: "Produtos", valor: 450.0, data: new Date("2026-05-09"), status: "confirmado", formaPagamento: "Pix", observacao: "Camisetas BeltSync" },
]

export const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"]

export const meses = [
  "Janeiro", "Fevereiro", "Marco", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
]

export function getNivelCor(nivel: string): string {
  const cores: Record<string, string> = {
    iniciante: "emerald",
    intermediario: "blue",
    avancado: "purple",
    competicao: "rose",
  }
  return cores[nivel] || "slate"
}

export function getNivelLabel(nivel: string): string {
  const labels: Record<string, string> = {
    iniciante: "Iniciante",
    intermediario: "Intermediario",
    avancado: "Avancado",
    competicao: "Competicao",
  }
  return labels[nivel] || nivel
}

export const treinoNivelColors: Record<string, string> = {
  iniciante: "border-l-emerald-500",
  intermediario: "border-l-blue-500",
  avancado: "border-l-purple-500",
  competicao: "border-l-rose-500",
}

export const treinoNivelBadges: Record<string, string> = {
  iniciante: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  intermediario: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  avancado: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  competicao: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
}

export function getStatusMensalidade(status: string) {
  const config: Record<string, { label: string; variant: "success" | "warning" | "destructive" | "secondary" }> = {
    pago: { label: "Pago", variant: "success" },
    pendente: { label: "Pendente", variant: "warning" },
    atrasado: { label: "Atrasado", variant: "destructive" },
    cancelado: { label: "Cancelado", variant: "secondary" },
  }
  return config[status] || { label: status, variant: "secondary" as const }
}

export function getIniciais(nome: string): string {
  return nome
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function totalEntradasMes(mes: number, ano: number): number {
  return financeiroMock
    .filter((t) => t.tipo === "entrada" && t.data.getMonth() + 1 === mes && t.data.getFullYear() === ano && t.status === "confirmado")
    .reduce((acc, t) => acc + t.valor, 0)
}

export function totalSaidasMes(mes: number, ano: number): number {
  return financeiroMock
    .filter((t) => t.tipo === "saida" && t.data.getMonth() + 1 === mes && t.data.getFullYear() === ano && t.status === "confirmado")
    .reduce((acc, t) => acc + t.valor, 0)
}
