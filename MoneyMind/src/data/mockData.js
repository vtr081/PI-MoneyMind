export const USUARIO_INICIAL = {
  nome: "Lucas",
  idade: 19,
  perfil: "Universitário • Estágio Meio Período",
  salarioMensal: 1450.0,
  contasOpenFinance: [
    { id: "nubank", banco: "Nubank", saldo: 680.5, status: "Sincronizado" },
    { id: "inter", banco: "Banco Inter", saldo: 439.5, status: "Sincronizado" },
  ],
};

export const EXTRATO_OPEN_FINANCE = [
  {
    id: 1,
    descricao: "Bolsa Estágio - Empresa Tech",
    categoria: "Salário",
    banco: "Nubank",
    valor: 1450.0,
    tipo: "entrada",
    data: "05/11/2026",
  },
  {
    id: 2,
    descricao: "iFood - Lanche Noite",
    categoria: "Delivery / Supérfluo",
    banco: "Nubank",
    valor: 48.9,
    tipo: "saida",
    data: "14/11/2026",
    cortavel: true,
    prioridadeCorte: "Alta",
  },
  {
    id: 3,
    descricao: "Uber - Volta Faculdade",
    categoria: "Transporte App",
    banco: "Banco Inter",
    valor: 34.5,
    tipo: "saida",
    data: "13/11/2026",
    cortavel: true,
    prioridadeCorte: "Média",
  },
  {
    id: 4,
    descricao: "Spotify + Streaming",
    categoria: "Assinaturas",
    banco: "Nubank",
    valor: 59.9,
    tipo: "saida",
    data: "10/11/2026",
    cortavel: true,
    prioridadeCorte: "Alta",
  },
  {
    id: 5,
    descricao: "Recarga Cartão Ônibus",
    categoria: "Transporte Essencial",
    banco: "Banco Inter",
    valor: 120.0,
    tipo: "saida",
    data: "06/11/2026",
    cortavel: false,
    prioridadeCorte: "Essencial",
  },
];

export const DIVIDAS_INICIAIS = [
  {
    id: "div-1",
    titulo: "Mensalidade Faculdade (Coparticipação)",
    categoria: "Educação",
    coluna: "pago",
    valorBase: 320.0,
    jurosPercentual: 0,
    valorTotal: 320.0,
    prazoMaximo: "10/11/2026",
    dataPagamento: "08/11/2026",
    bancoOrigem: "Nubank",
    prioridade: "Essencial",
  },
  {
    id: "div-2",
    titulo: "Internet + Celular",
    categoria: "Contas Fixas",
    coluna: "pago",
    valorBase: 95.0,
    jurosPercentual: 0,
    valorTotal: 95.0,
    prazoMaximo: "12/11/2026",
    dataPagamento: "11/11/2026",
    bancoOrigem: "Banco Inter",
    prioridade: "Essencial",
  },
  {
    id: "div-3",
    titulo: "Fatura Cartão Nubank (Compras Online)",
    categoria: "Cartão de Crédito",
    coluna: "a_pagar",
    valorBase: 380.0,
    jurosPercentual: 0,
    valorTotal: 380.0,
    prazoMaximo: "20/11/2026",
    dataPagamento: null,
    bancoOrigem: "Nubank",
    prioridade: "Alta",
  },
  {
    id: "div-4",
    titulo: "Parcela Curso Inglês",
    categoria: "Educação",
    coluna: "atrasado",
    valorBase: 160.0,
    jurosPercentual: 4.5,
    valorTotal: 167.2,
    prazoMaximo: "12/11/2026",
    dataPagamento: null,
    bancoOrigem: "Banco Inter",
    prioridade: "Alta",
  },
  {
    id: "div-5",
    titulo: "Conserto Tela Celular",
    categoria: "Imprevisto",
    coluna: "fazer_extra",
    valorBase: 260.0,
    jurosPercentual: 2.0,
    valorTotal: 265.2,
    prazoMaximo: "28/11/2026",
    dataPagamento: null,
    bancoOrigem: "Pix / Manual",
    prioridade: "Média",
  },
];

export const FAMILIA_INICIAL = [
  {
    id: "fam-1",
    nome: "Lucas (Você)",
    parentesco: "Administrador",
    gastoMensal: 678.3,
    corHex: "#16A34A",
    corClasse: "bg-brand-600",
    principaisGastos: ["Faculdade (R$ 320)", "Cartão Nubank (R$ 380)", "Delivery/Apps"],
  },
  {
    id: "fam-2",
    nome: "Carla",
    parentesco: "Mãe",
    gastoMensal: 1420.0,
    corHex: "#0F4C30",
    corClasse: "bg-brand-800",
    principaisGastos: ["Supermercado (R$ 780)", "Energia e Água (R$ 340)", "Farmácia (R$ 300)"],
  },
  {
    id: "fam-3",
    nome: "Roberto",
    parentesco: "Pai",
    gastoMensal: 1180.0,
    corHex: "#0284C7",
    corClasse: "bg-sky-600",
    principaisGastos: ["Aluguel / Condomínio (R$ 850)", "Combustível (R$ 330)"],
  },
  {
    id: "fam-4",
    nome: "Pedro",
    parentesco: "Irmão",
    gastoMensal: 310.0,
    corHex: "#D97706",
    corClasse: "bg-amber-600",
    principaisGastos: ["Transporte Escolar (R$ 180)", "Lanches e Jogos (R$ 130)"],
  },
];

export const GASTOS_FISICOS_INICIAIS = [
  {
    id: "fis-1",
    descricao: "Café + Pão de Queijo na Padaria",
    categoria: "Alimentação",
    valor: 14.5,
    data: "16/11/2026",
    origem: "App Web",
  },
  {
    id: "fis-2",
    descricao: "Passagem Van Universitária",
    categoria: "Transporte",
    valor: 18.0,
    data: "15/11/2026",
    origem: "App Web",
  },
  {
    id: "fis-3",
    descricao: "Corte de Cabelo (Barbearia)",
    categoria: "Cuidados Pessoais",
    valor: 35.0,
    data: "12/11/2026",
    origem: "App Web",
  },
];

export const DICAS_DIARIAS = [
  {
    id: 1,
    titulo: "A Regra das 24 Horas nas Compras Online",
    tag: "Consumo Consciente",
    situacao: "Viu uma promoção na internet no meio do mês?",
    dica: "Coloque o item no carrinho e espere 24 horas antes de finalizar o Pix ou cartão. 70% das compras por impulso perdem o apelo no dia seguinte.",
    economiaEstimada: "R$ 120,00/mês",
  },
  {
    id: 2,
    titulo: "Cuidado com os 'Gastos Invisíveis' (R$ 15 a R$ 30)",
    tag: "Controle Diário",
    situacao: "O dinheiro sumiu antes do dia 20 e você não sabe onde foi?",
    dica: "Um café, um lanche ou uma corrida curta de app de R$ 22 por dia custam R$ 440 em 20 dias úteis — quase 30% de um salário de estágio.",
    economiaEstimada: "R$ 210,00/mês",
  },
  {
    id: 3,
    titulo: "Separe o Comprometido no Dia do Pagamento",
    tag: "Salário Inteligente",
    situacao: "Acabou de receber o salário na conta?",
    dica: "Nunca olhe o saldo total como dinheiro livre. Antes de sair com os amigos, subtraia todas as contas da coluna 'A Pagar' do Kanban.",
    economiaEstimada: "Evita juros de 12% a.m.",
  },
  {
    id: 4,
    titulo: "Como Fazer Renda Extra Rápida no Fim de Semana",
    tag: "Semáforo Vermelho",
    situacao: "Faltou dinheiro para fechar alguma dívida este mês?",
    dica: "Venda itens parados, faça freelas digitais (design, digitação, edição) ou entregas/eventos no sábado para cobrir exatamente o valor da coluna 'Precisa Fazer Extra'.",
    economiaEstimada: "+ R$ 150 a R$ 300/mês",
  },
];

export const SITUACOES_SALARIO = [
  {
    periodo: "Dias 01 a 10 (Caiu o Salário)",
    status: "Euforia Financeira",
    cor: "emerald",
    orientacao:
      "Pague primeiro as contas essenciais e atualize seu Kanban. Deixe o dinheiro das faturas futuras separado para não gastar por engano.",
  },
  {
    periodo: "Dias 11 a 20 (Meio do Mês)",
    status: "Zona de Atenção",
    cor: "amber",
    orientacao:
      "Divida seu saldo livre pelos dias restantes até o próximo salário. Esse é o seu teto máximo de gasto por dia.",
  },
  {
    periodo: "Dias 21 a 30 (Reta Final)",
    status: "Modo Economia",
    cor: "red",
    orientacao:
      "Corte delivery e transporte por aplicativo. Se houver conta em 'Precisa Fazer Extra', foque em gerar renda pontual antes que vire juros.",
  },
];

export const MODULOS_EDUCACAO = [
  {
    id: "mod-1",
    titulo: "1. Entendendo seu Salário Líquido vs. Comprometido",
    duracao: "4 min",
    nivel: "Iniciante",
    resumo:
      "Aprenda por que ter R$ 1.000 na conta não significa poder gastar R$ 1.000 e como evitar a armadilha do dia 20.",
  },
  {
    id: "mod-2",
    titulo: "2. Método 50-30-20 Adaptado para Jovens",
    duracao: "5 min",
    nivel: "Essencial",
    resumo:
      "Como dividir uma renda limitada entre necessidades básicas (50%), lazer sem culpa (30%) e quitação de dívidas/reserva (20%).",
  },
  {
    id: "mod-3",
    titulo: "3. Juros de Cartão e Atraso: Como Não Virar Bola de Neve",
    duracao: "6 min",
    nivel: "Prático",
    resumo:
      "Entenda quanto custa atrasar um boleto ou pagar o mínimo do cartão e como priorizar dívidas no quadro Kanban.",
  },
];
