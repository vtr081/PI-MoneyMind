import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Sun,
  Moon,
  ShieldCheck,
  Lock,
  ArrowRight,
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  LayoutDashboard,
  Kanban,
  RefreshCw,
  LogOut,
  Banknote,
  Plus,
  Trash2,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Users,
  Database,
  Activity,
  Menu,
  X,
  Eye,
  EyeOff,
  Calendar,
  GripVertical,
  Scissors,
  GraduationCap,
  Settings,
  Send,
  MessageCircle,
  Unlink,
  Clock,
  FileCheck,
  Info,
  ChevronDown,
  ChevronUp,
  UserPlus,
  CreditCard,
  Sparkles,
  Bot,
  RotateCcw,
  Maximize2,
} from 'lucide-react';

// ============================================================================
// 1. DADOS & CATÁLOGO (SIMULAÇÃO EM MEMÓRIA DE BACK-END NODE.JS + MYSQL MVC)
// ============================================================================

const BANKS_CATALOG = [
  {
    id: 'nubank',
    name: 'Nubank',
    shortName: 'Nu',
    color: '#820AD1',
    accountType: 'Conta Corrente',
    maskedAccount: 'Ag 0001 • Cc ••••4821',
    balance: 2450.8,
  },
  {
    id: 'itau',
    name: 'Itaú Unibanco',
    shortName: 'Itaú',
    color: '#EC7000',
    accountType: 'Uniclass',
    maskedAccount: 'Ag 7392 • Cc ••••1903',
    balance: 1890.4,
  },
  {
    id: 'inter',
    name: 'Banco Inter',
    shortName: 'Inter',
    color: '#FF7A00',
    accountType: 'Conta Digital',
    maskedAccount: 'Ag 0001 • Cc ••••8117',
    balance: 940.0,
  },
  {
    id: 'santander',
    name: 'Santander',
    shortName: 'San',
    color: '#EC0000',
    accountType: 'Select',
    maskedAccount: 'Ag 3418 • Cc ••••7740',
    balance: 1320.5,
  },
  {
    id: 'bradesco',
    name: 'Bradesco',
    shortName: 'Brad',
    color: '#CC092F',
    accountType: 'Conta Corrente',
    maskedAccount: 'Ag 2054 • Cc ••••6501',
    balance: 1150.0,
  },
  {
    id: 'c6',
    name: 'C6 Bank',
    shortName: 'C6',
    color: '#27272A',
    accountType: 'Conta Global',
    maskedAccount: 'Ag 0001 • Cc ••••3049',
    balance: 780.2,
  },
];

const SYNC_STAGES = [
  'Estabelecendo túnel criptografado TLS / OAuth 2.0...',
  'Validando consentimento individual junto a cada banco...',
  'Importando saldos consolidados e extratos recentes...',
  'Calculando seu Semáforo Financeiro...',
];

const CONSENT_SCOPES = [
  {
    title: 'Saldo em conta',
    desc: 'Consulta periódica de saldo disponível em conta corrente e digital.',
  },
  {
    title: 'Extrato e transações',
    desc: 'Classificação automática de gastos essenciais e itens cortáveis.',
  },
  {
    title: 'Faturas de cartão',
    desc: 'Acompanhamento de vencimentos e valores em aberto.',
  },
];

const KANBAN_COLUMNS = [
  { id: 'a_pagar', title: 'A Pagar', dot: '#64748B' },
  { id: 'atrasado', title: 'Atrasado', dot: '#EF4444' },
  { id: 'fazer_extra', title: 'Fazer Extra', dot: '#F59E0B' },
  { id: 'pago', title: 'Pago', dot: '#10B981' },
];

const INITIAL_USERS = [
  {
    id: 'u-lucas',
    name: 'Lucas Andrade',
    email: 'lucas@moneymind.com',
    passwordHash: '123456',
    role: 'user',
    salary: 4200.0,
    hasSyncedOnce: false,
    connectedBanks: [],
  },
  {
    id: 'u-admin',
    name: 'Marina Costa',
    email: 'admin@moneymind.com',
    passwordHash: 'admin123',
    role: 'admin',
    salary: 9800.0,
    hasSyncedOnce: true,
    connectedBanks: [],
  },
  {
    id: 'u-2',
    name: 'Camila Ferreira',
    email: 'camila.ferreira@gmail.com',
    passwordHash: '123456',
    role: 'user',
    salary: 5100.0,
    hasSyncedOnce: true,
    connectedBanks: ['nubank', 'itau', 'inter'],
  },
  {
    id: 'u-3',
    name: 'Rafael Mendes',
    email: 'rafael.mendes@outlook.com',
    passwordHash: '123456',
    role: 'user',
    salary: 3600.0,
    hasSyncedOnce: true,
    connectedBanks: ['nubank', 'santander'],
  },
  {
    id: 'u-4',
    name: 'Juliana Rocha',
    email: 'juliana.rocha@uol.com.br',
    passwordHash: '123456',
    role: 'user',
    salary: 4900.0,
    hasSyncedOnce: false,
    connectedBanks: [],
  },
];

const createSeedDebtsForUser = (userId) => [
  {
    id: `${userId}-d1`,
    userId,
    title: 'Aluguel Residencial',
    amount: 1250.0,
    dueDate: '2026-12-05',
    status: 'a_pagar',
  },
  {
    id: `${userId}-d2`,
    userId,
    title: 'Fatura Cartão Principal',
    amount: 680.0,
    dueDate: '2026-12-02',
    status: 'atrasado',
  },
  {
    id: `${userId}-d3`,
    userId,
    title: 'Parcela Notebook',
    amount: 340.0,
    dueDate: '2026-12-10',
    status: 'fazer_extra',
  },
  {
    id: `${userId}-d4`,
    userId,
    title: 'Internet Fibra 500Mb',
    amount: 119.9,
    dueDate: '2026-11-20',
    status: 'pago',
  },
];

const INITIAL_DEBTS = [
  ...createSeedDebtsForUser('u-lucas'),
  {
    id: 'u-2-d1',
    userId: 'u-2',
    title: 'Condomínio Mensal',
    amount: 540.0,
    dueDate: '2026-12-08',
    status: 'a_pagar',
  },
  {
    id: 'u-3-d1',
    userId: 'u-3',
    title: 'Parcela Pós-Graduação',
    amount: 490.0,
    dueDate: '2026-12-01',
    status: 'atrasado',
  },
];

const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-1',
    title: 'Supermercado Assaí',
    category: 'Alimentação',
    bank: 'Nubank',
    date: 'Hoje, 14:22',
    amount: 420.5,
    cortavel: false,
  },
  {
    id: 'tx-2',
    title: 'iFood Delivery',
    category: 'Delivery',
    bank: 'Itaú Unibanco',
    date: 'Ontem, 21:10',
    amount: 118.9,
    cortavel: true,
  },
  {
    id: 'tx-3',
    title: 'Assinatura Streaming 4K',
    category: 'Assinaturas',
    bank: 'Nubank',
    date: '27 Nov',
    amount: 59.9,
    cortavel: true,
  },
  {
    id: 'tx-4',
    title: 'Conta de Energia',
    category: 'Moradia',
    bank: 'Itaú Unibanco',
    date: '25 Nov',
    amount: 215.0,
    cortavel: false,
  },
  {
    id: 'tx-5',
    title: 'Uber Corridas',
    category: 'Transporte',
    bank: 'Nubank',
    date: '24 Nov',
    amount: 84.4,
    cortavel: true,
  },
  {
    id: 'tx-6',
    title: 'Cafeteria Artesanal',
    category: 'Lazer',
    bank: 'C6 Bank',
    date: '22 Nov',
    amount: 47.0,
    cortavel: true,
  },
];

const INITIAL_CASH_EXPENSES = [
  {
    id: 'cash-1',
    userId: 'u-lucas',
    description: 'Padaria do Bairro',
    category: 'Alimentação',
    amount: 32.0,
    origin: 'APP_WEB',
    createdAt: 'Hoje, 07:35',
  },
  {
    id: 'cash-2',
    userId: 'u-lucas',
    description: 'Estacionamento Centro',
    category: 'Transporte',
    amount: 22.0,
    origin: 'WHATSAPP_BOT',
    createdAt: 'Ontem, 17:15',
  },
];

const FAMILY_COLORS = ['#10B981', '#0EA5E9', '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6'];

const createInitialFamily = (firstName = 'Lucas') => [
  {
    id: 'fam-self',
    name: `${firstName} (Você)`,
    role: 'Titular',
    monthlySpend: 850.0,
    color: '#10B981',
    isSelf: true,
  },
  {
    id: 'fam-maria',
    name: 'Maria (Mãe)',
    role: 'Mãe',
    monthlySpend: 1240.0,
    color: '#0EA5E9',
    isSelf: false,
  },
  {
    id: 'fam-joao',
    name: 'João (Pai)',
    role: 'Pai',
    monthlySpend: 1120.0,
    color: '#F59E0B',
    isSelf: false,
  },
  {
    id: 'fam-ana',
    name: 'Ana (Irmã)',
    role: 'Irmã',
    monthlySpend: 420.0,
    color: '#8B5CF6',
    isSelf: false,
  },
];

const INITIAL_LESSONS = [
  {
    id: 'les-1',
    title: 'Reserva de Emergência sem mistério',
    duration: '4 min',
    tag: 'Fundamentos',
    summary:
      'Antes de pensar em renda variável ou objetivos de longo prazo, construa de 3 a 6 meses do seu custo de vida em liquidez diária (Tesouro Selic ou CDB 100% CDI). Isso impede que um imprevisto vire dívida no rotativo.',
    actionTip:
      'Comece separando 10% a 20% assim que o salário cair — não o que sobrar no fim do mês.',
    completed: true,
  },
  {
    id: 'les-2',
    title: 'Por que o rotativo do cartão destrói o orçamento',
    duration: '5 min',
    tag: 'Dívidas',
    summary:
      'Pagar o valor mínimo da fatura aciona alguns dos juros mais altos do mercado brasileiro. Ao usar o quadro Contas & Dívidas do MoneyMind, priorize zerar itens em "Atrasado" e "Fazer Extra" antes de qualquer gasto cortável.',
    actionTip: 'Ative o filtro "Cortáveis" no extrato para localizar onde recuperar fôlego rápido.',
    completed: false,
  },
  {
    id: 'les-3',
    title: 'Open Finance Brasil e gastos invisíveis',
    duration: '3 min',
    tag: 'Estratégia',
    summary:
      'Centralizar suas contas em modo somente leitura elimina o ponto cego entre múltiplos cartões. Somado ao registro rápido de dinheiro físico no WhatsApp Bot, você enxerga o Saldo Livre Real sem planilhas manuais.',
    actionTip: 'Revise assinaturas recorrentes e pedidos por delivery uma vez por domingo.',
    completed: false,
  },
];

const MARKET_TICKERS = [
  { code: 'USD', value: 5.78, change: '+0,42%', positive: true },
  { code: 'EUR', value: 6.15, change: '-0,18%', positive: false },
  { code: 'BTC', value: 498500.0, change: '+2,14%', positive: true },
];

const INITIAL_ADMIN_LOGS = [
  {
    id: 'log-1',
    timestamp: 'Hoje, 07:14',
    userEmail: 'camila.ferreira@gmail.com',
    action: 'CONSENT_GRANTED',
    details: 'Autorizou Open Finance Brasil (12m) para Nubank, Itaú Unibanco e Banco Inter.',
    status: 'success',
  },
  {
    id: 'log-2',
    timestamp: 'Ontem, 19:42',
    userEmail: 'rafael.mendes@outlook.com',
    action: 'SYNC_COMPLETED',
    details: 'Sincronização de saldos concluída em Nubank e Santander • HTTP 200.',
    status: 'success',
  },
  {
    id: 'log-3',
    timestamp: '28 Nov, 15:10',
    userEmail: 'juliana.rocha@uol.com.br',
    action: 'ONBOARDING_PENDING',
    details: 'Cadastro finalizado; aguardando primeiro consentimento bancário.',
    status: 'pending',
  },
];

// ============================================================================
// 2. UTILITÁRIOS DE FORMATAÇÃO, DESIGN SYSTEM & REGRAS DE NEGÓCIO
// ============================================================================

const formatBRL = (value, hidden = false) => {
  if (hidden) return 'R$ •••••';
  const num = Number.isFinite(Number(value)) ? Number(value) : 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(num);
};

const parseCurrencyInput = (raw) => {
  try {
    if (typeof raw === 'number') return raw;
    if (typeof raw !== 'string') return NaN;
    const cleaned = raw.trim().replace(/R\$\s?/gi, '');
    if (!cleaned) return NaN;
    if (cleaned.includes(',')) {
      return parseFloat(cleaned.replace(/\./g, '').replace(',', '.'));
    }
    return parseFloat(cleaned);
  } catch {
    return NaN;
  }
};

const formatDateBR = (dateStr) => {
  if (!dateStr) return 'Sem prazo';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

const getBankBalanceTotal = (bankIds = []) =>
  bankIds.reduce((sum, id) => {
    const bank = BANKS_CATALOG.find((b) => b.id === id);
    return sum + (bank ? bank.balance : 0);
  }, 0);

const parseWhatsAppMessage = (text) => {
  try {
    const match = text.match(/(?:r\$\s*)?(\d+(?:[.,]\d{1,2})?)/i);
    if (!match) return null;
    const amount = parseCurrencyInput(match[1]);
    if (!Number.isFinite(amount) || amount <= 0) return null;

    let desc = text
      .replace(match[0], ' ')
      .replace(
        /\b(gastei|comprei|paguei|reais|real|dinheiro|especie|espécie|com|por|em|no|na|nos|nas|de|do|da|um|uma)\b/gi,
        ' '
      )
      .replace(/[^a-zA-ZÀ-ÿ0-9\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!desc) desc = 'Gasto em espécie';
    else desc = desc.charAt(0).toUpperCase() + desc.slice(1);

    const lower = desc.toLowerCase();
    let category = 'Geral';
    if (/(padaria|feira|mercado|pão|almoço|jantar|lanche|café|pizza|açaí|pastel)/.test(lower)) {
      category = 'Alimentação';
    } else if (/(uber|táxi|taxi|ônibus|onibus|metrô|metro|estacionamento|gasolina)/.test(lower)) {
      category = 'Transporte';
    } else if (/(farmácia|farmacia|remédio|remedio|consulta)/.test(lower)) {
      category = 'Saúde';
    } else if (/(cinema|bar|show|ingresso|lazer|sorvete)/.test(lower)) {
      category = 'Lazer';
    }

    return { description: desc, amount, category };
  } catch {
    return null;
  }
};

const computeSemaforo = ({ saldoTotal, saldoLivre, userDebts, connectedCount }) => {
  const hasFazerExtra = userDebts.some((d) => d.status === 'fazer_extra');
  const hasAtrasado = userDebts.some((d) => d.status === 'atrasado');

  if (connectedCount === 0) {
    return {
      level: 'yellow',
      label: 'Conecte um banco',
      reason: 'Vincule ao menos uma instituição via Open Finance para calcular sua saúde financeira.',
      dotColor: '#F59E0B',
      pillLight: 'bg-amber-50 text-amber-800 border-amber-200',
      pillDark: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      pulse: true,
    };
  }

  if (hasFazerExtra || saldoLivre < 0 || (saldoTotal > 0 && saldoLivre < saldoTotal * 0.15)) {
    return {
      level: 'red',
      label: 'Atenção Crítica',
      reason: hasFazerExtra
        ? 'Existe compromisso em "Fazer Extra" no Kanban pedindo corte de gastos ou renda extra.'
        : 'Seu Saldo Livre Real está negativo ou abaixo da faixa de segurança de 15%.',
      dotColor: '#EF4444',
      pillLight: 'bg-red-50 text-red-700 border-red-200',
      pillDark: 'bg-red-500/15 text-red-300 border-red-500/30',
      pulse: true,
    };
  }

  if (hasAtrasado || (saldoTotal > 0 && saldoLivre < saldoTotal * 0.35)) {
    return {
      level: 'yellow',
      label: 'Orçamento Sensível',
      reason: hasAtrasado
        ? 'Há conta marcada como "Atrasado" no Kanban. Resolva primeiro para evitar juros.'
        : 'Sua folga mensal está abaixo de 35%. Vale revisar os itens cortáveis do extrato.',
      dotColor: '#F59E0B',
      pillLight: 'bg-amber-50 text-amber-800 border-amber-200',
      pillDark: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      pulse: false,
    };
  }

  return {
    level: 'green',
    label: 'Saúde Ideal',
    reason: 'Contas em dia, sem pressão no Kanban e ótima margem livre para poupar.',
    dotColor: '#10B981',
    pillLight: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    pillDark: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    pulse: false,
  };
};

/**
 * Paleta editorial adaptável (Modo Claro & Modo Escuro)
 */
const getTokens = (isDark) => ({
  canvas: isDark ? 'bg-[#090D0B] text-[#F4F6F4]' : 'bg-[#F4F5F2] text-[#0B1F16]',
  card: isDark
    ? 'bg-[#111714] border-emerald-950/90 text-[#F4F6F4]'
    : 'bg-white border-stone-200/80 text-[#0B1F16]',
  cardSubtle: isDark
    ? 'bg-[#0D1310] border-emerald-950/70 text-[#E5EAE6]'
    : 'bg-[#F8F9F6] border-stone-200/70 text-[#1A2F25]',
  sidebar: isDark
    ? 'bg-[#0C110F] border-emerald-950/80 text-[#F4F6F4]'
    : 'bg-[#FAFBF9] border-stone-200/80 text-[#0B1F16]',
  topbar: isDark
    ? 'bg-[#090D0B]/90 border-emerald-950/70'
    : 'bg-[#F4F5F2]/90 border-stone-200/70',
  textPrimary: isDark ? 'text-[#F4F6F4]' : 'text-[#0B1F16]',
  textSecondary: isDark ? 'text-[#94A39B]' : 'text-[#52655B]',
  textMuted: isDark ? 'text-[#64746C]' : 'text-[#7C8E85]',
  border: isDark ? 'border-emerald-950/80' : 'border-stone-200/80',
  divide: isDark ? 'divide-emerald-950/70' : 'divide-stone-100',
  hoverRow: isDark ? 'hover:bg-emerald-950/40' : 'hover:bg-stone-50',
  input: isDark
    ? 'bg-[#090D0B] border-emerald-950 text-[#F4F6F4] placeholder:text-[#55645C] focus:border-emerald-400/70 focus:ring-emerald-400/15'
    : 'bg-[#F8F9F6] border-stone-200 text-[#0B1F16] placeholder:text-stone-400 focus:border-emerald-600 focus:ring-emerald-500/15',
  btnPrimary: isDark
    ? 'bg-[#34D399] hover:bg-[#4ADE80] text-[#061810] font-semibold'
    : 'bg-[#0B1F16] hover:bg-[#143325] text-white font-semibold',
  btnEmerald: isDark
    ? 'bg-[#34D399] hover:bg-[#4ADE80] text-[#061810] font-semibold'
    : 'bg-[#059669] hover:bg-[#047857] text-white font-semibold',
  btnSecondary: isDark
    ? 'bg-[#151D19] hover:bg-[#1C2621] text-[#D7E0DA] border border-emerald-950'
    : 'bg-white hover:bg-stone-50 text-[#23382D] border border-stone-200',
});

function TypographyStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      .mm-app {
        font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
      .mm-mono {
        font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
        font-variant-numeric: tabular-nums;
      }
      .mm-num {
        font-variant-numeric: tabular-nums;
      }
    `}</style>
  );
}

function BrandMark({ size = 'md' }) {
  const dims = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-9 h-9 rounded-xl';
  return (
    <div
      className={`${dims} bg-gradient-to-br from-[#059669] to-[#064E3B] text-white flex items-center justify-center shrink-0 shadow-sm ring-1 ring-emerald-400/20`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 18V7.5L12 13.5L20 7.5V18"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="6" r="2" fill="#34D399" />
      </svg>
    </div>
  );
}

function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Alternar tema"
      title={isDark ? 'Ativar Modo Claro' : 'Ativar Modo Escuro'}
      className={`w-9 h-9 rounded-xl border flex items-center justify-center transition cursor-pointer ${
        isDark
          ? 'bg-[#111714] border-emerald-950/90 text-amber-300 hover:bg-[#18211D]'
          : 'bg-white border-stone-200/90 text-[#3E5248] hover:bg-stone-50'
      }`}
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}

// ============================================================================
// 3. TELA 1 — LOGIN / CADASTRO (SPLIT-SCREEN EDITORIAL)
// ============================================================================

function AuthScreen({ isDark, onToggleTheme, onLogin, onRegister }) {
  const t = getTokens(isDark);
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [salary, setSalary] = useState('4200');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const quickFill = (presetEmail, presetPassword) => {
    setMode('login');
    setEmail(presetEmail);
    setPassword(presetPassword);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password.trim()) {
      setError('Informe seu e-mail e sua senha.');
      return;
    }
    if (mode === 'register' && name.trim().length < 2) {
      setError('Digite seu nome completo.');
      return;
    }
    if (mode === 'register' && password.trim().length < 4) {
      setError('A senha deve ter pelo menos 4 caracteres.');
      return;
    }
    const parsedSalary = parseCurrencyInput(salary);
    if (mode === 'register' && (!Number.isFinite(parsedSalary) || parsedSalary <= 0)) {
      setError('Informe um salário mensal válido.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res =
        mode === 'login'
          ? onLogin(cleanEmail, password.trim())
          : onRegister(name.trim(), cleanEmail, password.trim(), parsedSalary);
      if (!res.ok) setError(res.message);
      setLoading(false);
    }, 220);
  };

  return (
    <div className={`min-h-screen w-full flex relative transition-colors duration-300 ${t.canvas}`}>
      <div className="fixed top-5 right-5 z-30">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>

      {/* Painel Esquerdo Editorial */}
      <div
        className="hidden lg:flex lg:w-[48%] xl:w-[50%] relative overflow-hidden p-12 xl:p-16 flex-col justify-between text-white"
        style={{
          background: 'linear-gradient(155deg, #071D14 0%, #0B2B1D 52%, #0E3524 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #A7F3D0 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full bg-emerald-400/15 blur-3xl"
        />

        <div className="relative z-10 flex items-center gap-3">
          <BrandMark />
          <span className="text-lg font-semibold tracking-tight text-white">MoneyMind</span>
        </div>

        <div className="relative z-10 max-w-md my-auto py-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-300/85 mb-5">
            Open Finance Brasil
          </p>
          <h1 className="text-4xl xl:text-[44px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#F4F6F4] mb-6">
            Clareza silenciosa sobre o seu dinheiro.
          </h1>
          <p className="text-sm leading-relaxed text-emerald-100/70 mb-12">
            Saldos bancários consolidados em modo somente leitura, contas organizadas em fluxo
            calmo e orçamento familiar transparente em uma única tela.
          </p>

          <div className="rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/[0.11] p-6 max-w-xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] uppercase tracking-[0.12em] text-emerald-200/70 font-medium">
                Saldo Livre Real
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Saúde Ideal
              </span>
            </div>
            <div className="text-3xl font-semibold tracking-tight text-white mm-mono">
              R$ 3.840,50
            </div>
            <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-[11px] text-emerald-100/60">
              <span>Leitura criptografada</span>
              <span className="text-emerald-300 font-medium">TLS 1.3</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs text-emerald-200/50">
          <Lock className="w-3.5 h-3.5" />
          <span>Autenticação JWT + bcrypt • Arquitetura MVC</span>
        </div>
      </div>

      {/* Painel Direito — Formulário */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-[400px]">
          <div className="flex lg:hidden items-center gap-2.5 mb-10">
            <BrandMark size="sm" />
            <span className={`text-base font-semibold tracking-tight ${t.textPrimary}`}>
              MoneyMind
            </span>
          </div>

          <div className="mb-8">
            <h2
              className={`text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] ${t.textPrimary}`}
            >
              {mode === 'login' ? 'Entrar na sua conta' : 'Criar nova conta'}
            </h2>
            <p className={`text-sm mt-2 ${t.textSecondary}`}>
              {mode === 'login'
                ? 'Acesse sua visão financeira consolidada.'
                : 'Cadastre-se e autorize seus bancos via Open Finance.'}
            </p>
          </div>

          {error && (
            <div
              className={`mb-6 flex items-start gap-2.5 px-4 py-3 rounded-xl border text-xs leading-relaxed ${
                isDark
                  ? 'bg-red-500/10 border-red-500/25 text-red-300'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                  Nome completo
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Lucas Andrade"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
                />
              </div>
            )}

            <div>
              <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                E-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@exemplo.com"
                className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
              />
            </div>

            <div>
              <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                Senha
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 pr-11 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-1.5 cursor-pointer ${t.textMuted}`}
                  aria-label="Alternar visibilidade da senha"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                  Salário mensal base (R$)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  placeholder="4200,00"
                  className={`w-full px-4 py-3 rounded-xl border text-sm mm-mono focus:outline-none focus:ring-2 transition ${t.input}`}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full mt-2 py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60 ${t.btnPrimary}`}
            >
              <span>
                {loading
                  ? 'Autenticando...'
                  : mode === 'login'
                  ? 'Continuar'
                  : 'Criar conta e conectar bancos'}
              </span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setError('');
              }}
              className={`text-xs font-medium transition cursor-pointer ${t.textSecondary} hover:underline`}
            >
              {mode === 'login' ? 'Não tem conta ainda? Criar agora' : 'Já possui conta? Entrar'}
            </button>
          </div>

          <div className={`mt-9 pt-7 border-t ${t.border}`}>
            <p className={`text-[11px] uppercase tracking-[0.14em] font-medium mb-3 ${t.textMuted}`}>
              Acesso demonstração
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => quickFill('lucas@moneymind.com', '123456')}
                className={`py-2.5 px-3.5 rounded-xl border text-left transition cursor-pointer ${t.card} ${t.hoverRow}`}
              >
                <span className={`block text-xs font-semibold ${t.textPrimary}`}>Usuário Demo</span>
                <span className={`block text-[11px] truncate mt-0.5 ${t.textMuted}`}>
                  lucas@moneymind.com
                </span>
              </button>

              <button
                type="button"
                onClick={() => quickFill('admin@moneymind.com', 'admin123')}
                className={`py-2.5 px-3.5 rounded-xl border text-left transition cursor-pointer ${t.card} ${t.hoverRow}`}
              >
                <span className={`block text-xs font-semibold ${t.textPrimary}`}>Admin Demo</span>
                <span className={`block text-[11px] truncate mt-0.5 ${t.textMuted}`}>
                  admin@moneymind.com
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. TELA 2 — FLUXO OPEN FINANCE (3 ETAPAS)
// ============================================================================

function OpenFinanceWizard({
  isDark,
  onToggleTheme,
  alreadyConnectedIds,
  canCancel,
  onCancel,
  onComplete,
}) {
  const t = getTokens(isDark);
  const [step, setStep] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [stageIdx, setStageIdx] = useState(0);
  const [syncFinished, setSyncFinished] = useState(false);

  const selectedBanks = useMemo(
    () => BANKS_CATALOG.filter((b) => selectedIds.includes(b.id)),
    [selectedIds]
  );

  const importedTotal = useMemo(
    () => selectedBanks.reduce((sum, b) => sum + b.balance, 0),
    [selectedBanks]
  );

  const toggleBank = (id) => {
    if (alreadyConnectedIds.includes(id)) return;
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    if (step !== 3 || syncFinished) return undefined;
    if (stageIdx < SYNC_STAGES.length - 1) {
      const timer = setTimeout(() => setStageIdx((s) => s + 1), 720);
      return () => clearTimeout(timer);
    }
    const doneTimer = setTimeout(() => setSyncFinished(true), 780);
    return () => clearTimeout(doneTimer);
  }, [step, stageIdx, syncFinished]);

  const progressPct = syncFinished
    ? 100
    : Math.round(((stageIdx + 1) / SYNC_STAGES.length) * 100);

  return (
    <div
      className={`fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-8 transition-colors duration-300 ${t.canvas}`}
    >
      <div className="fixed top-5 right-5 z-50">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>

      <div className="w-full max-w-2xl my-8">
        {/* Stepper */}
        <div className="flex items-center justify-center gap-3 mb-7">
          {[
            { num: 1, label: 'Instituições' },
            { num: 2, label: 'Autorização' },
            { num: 3, label: 'Sincronização' },
          ].map((item, i) => {
            const active = step === item.num;
            const done = step > item.num || (step === 3 && syncFinished);
            return (
              <React.Fragment key={item.num}>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full text-[11px] font-semibold flex items-center justify-center transition ${
                      done
                        ? 'bg-emerald-500 text-[#061810]'
                        : active
                        ? isDark
                          ? 'bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/50'
                          : 'bg-[#0B1F16] text-white'
                        : isDark
                        ? 'bg-[#151D19] text-[#64746C]'
                        : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {done ? <Check className="w-3.5 h-3.5 stroke-[2.6]" /> : item.num}
                  </div>
                  <span
                    className={`text-xs font-medium hidden sm:inline ${
                      active || done ? t.textPrimary : t.textMuted
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                {i < 2 && (
                  <div
                    className={`w-8 h-px ${
                      step > item.num
                        ? 'bg-emerald-500'
                        : isDark
                        ? 'bg-emerald-950'
                        : 'bg-stone-300'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className={`rounded-3xl border shadow-sm p-6 sm:p-10 ${t.card}`}>
          <div className="flex items-start justify-between gap-4 mb-7">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-500 mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Open Finance Brasil</span>
              </div>
              <h2
                className={`text-xl sm:text-2xl font-semibold tracking-[-0.02em] ${t.textPrimary}`}
              >
                {step === 1 && 'Escolha suas instituições'}
                {step === 2 && 'Termo de Autorização'}
                {step === 3 &&
                  (syncFinished ? 'Contas sincronizadas' : 'Conectando com segurança')}
              </h2>
            </div>

            {canCancel && step < 3 && (
              <button
                type="button"
                onClick={onCancel}
                className={`p-2 rounded-xl transition cursor-pointer ${t.hoverRow} ${t.textSecondary}`}
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* ETAPA 1 */}
          {step === 1 && (
            <div>
              <p className={`text-sm leading-relaxed mb-6 ${t.textSecondary}`}>
                Selecione os bancos que deseja vincular. Os saldos permanecem protegidos e só são
                importados após o seu consentimento formal na próxima etapa.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {BANKS_CATALOG.map((bank) => {
                  const connected = alreadyConnectedIds.includes(bank.id);
                  const selected = selectedIds.includes(bank.id);
                  return (
                    <button
                      key={bank.id}
                      type="button"
                      disabled={connected}
                      onClick={() => toggleBank(bank.id)}
                      className={`p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition ${
                        connected
                          ? `${t.cardSubtle} opacity-55 cursor-not-allowed`
                          : selected
                          ? isDark
                            ? 'bg-emerald-500/10 border-emerald-400/70 ring-1 ring-emerald-400/30 cursor-pointer'
                            : 'bg-emerald-50/70 border-emerald-500 ring-1 ring-emerald-500/20 cursor-pointer'
                          : `${t.cardSubtle} ${t.hoverRow} cursor-pointer`
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className="w-10 h-10 rounded-xl text-white font-bold text-xs flex items-center justify-center shrink-0"
                          style={{ backgroundColor: bank.color }}
                        >
                          {bank.shortName}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-sm font-semibold truncate ${t.textPrimary}`}>
                              {bank.name}
                            </span>
                            {connected && (
                              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500">
                                Conectado
                              </span>
                            )}
                          </div>
                          <div className={`text-[11px] mm-mono mt-0.5 truncate ${t.textMuted}`}>
                            {bank.maskedAccount}
                          </div>
                          <div className={`text-[11px] mt-1 flex items-center gap-1 ${t.textSecondary}`}>
                            <Lock className="w-3 h-3 opacity-70" />
                            <span>
                              {connected ? formatBRL(bank.balance) : 'Saldo protegido ••••'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {!connected && (
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition ${
                            selected
                              ? 'bg-emerald-500 text-[#061810]'
                              : isDark
                              ? 'border border-emerald-900'
                              : 'border border-stone-300 bg-white'
                          }`}
                        >
                          {selected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div
                className={`pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${t.border}`}
              >
                <span className={`text-xs ${t.textSecondary}`}>
                  {selectedIds.length === 0
                    ? 'Escolha ao menos 1 banco para continuar.'
                    : `${selectedIds.length} instituição(ões) pronta(s) para autorização.`}
                </span>
                <div className="flex items-center gap-2.5">
                  {!canCancel && (
                    <button
                      type="button"
                      onClick={() => onComplete([])}
                      className={`px-4 py-2.5 rounded-xl text-xs font-medium cursor-pointer transition ${t.btnSecondary}`}
                    >
                      Agora não
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={selectedIds.length === 0}
                    onClick={() => setStep(2)}
                    className={`px-5 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed ${t.btnPrimary}`}
                  >
                    <span>Continuar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ETAPA 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <p
                  className={`text-[11px] uppercase tracking-[0.12em] font-semibold mb-2.5 ${t.textMuted}`}
                >
                  Bancos selecionados
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedBanks.map((bank) => (
                    <span
                      key={bank.id}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${t.cardSubtle}`}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: bank.color }}
                      />
                      <span>{bank.name}</span>
                      <span className={`mm-mono text-[11px] ${t.textMuted}`}>
                        {bank.maskedAccount.split('• ')[1]}
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={`p-4 rounded-2xl border flex items-start gap-3 ${
                  isDark
                    ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200'
                    : 'bg-emerald-50/80 border-emerald-200/80 text-emerald-950'
                }`}
              >
                <Lock className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <strong className="font-semibold block mb-0.5">
                    Acesso somente leitura • Nunca movimentamos seu dinheiro
                  </strong>
                  Validade do consentimento: <strong>12 meses</strong>, revogável a qualquer
                  momento na aba Configurações.
                </div>
              </div>

              <div className={`rounded-2xl border p-5 space-y-3.5 ${t.cardSubtle}`}>
                <p className={`text-[11px] uppercase tracking-[0.12em] font-semibold ${t.textMuted}`}>
                  Escopos solicitados
                </p>
                {CONSENT_SCOPES.map((scope) => (
                  <div key={scope.title} className="flex items-start gap-3">
                    <FileCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <div className={`text-sm font-medium ${t.textPrimary}`}>{scope.title}</div>
                      <div className={`text-xs ${t.textSecondary}`}>{scope.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <label
                className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition ${
                  consentAccepted
                    ? isDark
                      ? 'bg-emerald-500/10 border-emerald-400/50'
                      : 'bg-emerald-50/70 border-emerald-400'
                    : t.cardSubtle
                }`}
              >
                <input
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-emerald-600 rounded cursor-pointer shrink-0"
                />
                <span className={`text-xs sm:text-sm leading-relaxed ${t.textPrimary}`}>
                  Autorizo o compartilhamento seguro de dados via Open Finance Brasil em modo
                  somente leitura.
                </span>
              </label>

              <div
                className={`pt-4 border-t flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 ${t.border}`}
              >
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition ${t.btnSecondary}`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>

                <button
                  type="button"
                  disabled={!consentAccepted}
                  onClick={() => {
                    setStageIdx(0);
                    setSyncFinished(false);
                    setStep(3);
                  }}
                  className={`px-6 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed ${t.btnEmerald}`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Autorizar e Conectar</span>
                </button>
              </div>
            </div>
          )}

          {/* ETAPA 3 */}
          {step === 3 && (
            <div className="space-y-6">
              {!syncFinished ? (
                <div className="space-y-6">
                  <div className="flex flex-col items-center text-center py-4">
                    <div className="relative w-20 h-20 flex items-center justify-center mb-4">
                      <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          fill="none"
                          stroke={isDark ? '#15251E' : '#E7E5E4'}
                          strokeWidth="5"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          fill="none"
                          stroke="#10B981"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray={2 * Math.PI * 34}
                          strokeDashoffset={2 * Math.PI * 34 * (1 - progressPct / 100)}
                          className="transition-all duration-500 ease-out"
                        />
                      </svg>
                      <span className={`absolute text-sm font-semibold mm-mono ${t.textPrimary}`}>
                        {progressPct}%
                      </span>
                    </div>
                    <p className={`text-sm font-medium ${t.textPrimary}`}>
                      {SYNC_STAGES[stageIdx]}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {SYNC_STAGES.map((label, idx) => {
                      const done = idx < stageIdx;
                      const current = idx === stageIdx;
                      return (
                        <div
                          key={label}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-xs sm:text-sm transition ${
                            current
                              ? isDark
                                ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-200'
                                : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                              : done
                              ? t.cardSubtle
                              : `border-transparent ${t.textMuted}`
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          ) : current ? (
                            <RefreshCw className="w-4 h-4 text-emerald-500 animate-spin shrink-0" />
                          ) : (
                            <span className="w-4 h-4 rounded-full border border-current opacity-30 shrink-0" />
                          )}
                          <span>{label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <p className={`text-sm ${t.textSecondary}`}>
                    Consentimento confirmado. Os saldos abaixo foram importados com sucesso:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedBanks.map((bank) => (
                      <div
                        key={bank.id}
                        className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${t.cardSubtle}`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-9 h-9 rounded-xl text-white font-bold text-xs flex items-center justify-center shrink-0"
                            style={{ backgroundColor: bank.color }}
                          >
                            {bank.shortName}
                          </div>
                          <div className="min-w-0">
                            <div className={`text-sm font-semibold truncate ${t.textPrimary}`}>
                              {bank.name}
                            </div>
                            <div className={`text-[11px] mm-mono truncate ${t.textMuted}`}>
                              {bank.maskedAccount}
                            </div>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-sm font-semibold text-emerald-500 mm-mono">
                            {formatBRL(bank.balance)}
                          </div>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-auto mt-0.5" />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isDark
                        ? 'bg-emerald-500/10 border-emerald-500/25'
                        : 'bg-emerald-50/80 border-emerald-200/80'
                    }`}
                  >
                    <div>
                      <span className={`text-xs block ${t.textSecondary}`}>
                        Saldo consolidado importado
                      </span>
                      <span className="text-2xl font-semibold text-emerald-500 mm-mono">
                        {formatBRL(importedTotal)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onComplete(selectedIds)}
                      className={`px-6 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition ${t.btnPrimary}`}
                    >
                      <span>Abrir Visão Geral</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. MODAL SLIDE-OVER DE DIAGNÓSTICO DO SEMÁFORO FINANCEIRO
// ============================================================================

function SemaforoDiagnosticModal({
  isDark,
  open,
  onClose,
  semaforo,
  saldoTotal,
  comprometido,
  totalFisico,
  saldoLivre,
  cortaveis,
}) {
  if (!open) return null;
  const t = getTokens(isDark);
  const economiaPotencial = cortaveis.reduce((s, item) => s + item.amount, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/45 backdrop-blur-sm" onClick={onClose} />
      <div
        className={`relative z-10 w-full max-w-md h-full border-l p-6 sm:p-8 overflow-y-auto flex flex-col justify-between shadow-2xl ${t.card}`}
      >
        <div>
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <span
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium mb-3 ${
                  isDark ? semaforo.pillDark : semaforo.pillLight
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: semaforo.dotColor }}
                />
                {semaforo.label}
              </span>
              <h3 className={`text-xl font-semibold tracking-tight ${t.textPrimary}`}>
                Diagnóstico do Semáforo
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className={`p-2 rounded-xl transition cursor-pointer ${t.hoverRow} ${t.textSecondary}`}
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className={`text-sm leading-relaxed mb-7 ${t.textSecondary}`}>{semaforo.reason}</p>

          <div className={`rounded-2xl border p-5 space-y-3 text-sm mb-7 ${t.cardSubtle}`}>
            <div className="flex justify-between">
              <span className={t.textSecondary}>Saldo Total (Open Finance)</span>
              <span className={`font-semibold mm-mono ${t.textPrimary}`}>
                {formatBRL(saldoTotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className={t.textSecondary}>Comprometido no Kanban</span>
              <span className="font-semibold mm-mono text-red-500">
                - {formatBRL(comprometido)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className={t.textSecondary}>Dinheiro Físico</span>
              <span className="font-semibold mm-mono text-amber-500">
                - {formatBRL(totalFisico)}
              </span>
            </div>
            <div className={`pt-3 border-t flex justify-between text-base ${t.border}`}>
              <span className={`font-semibold ${t.textPrimary}`}>Saldo Livre Real</span>
              <span
                className={`font-bold mm-mono ${
                  saldoLivre < 0 ? 'text-red-500' : 'text-emerald-500'
                }`}
              >
                {formatBRL(saldoLivre)}
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${t.textMuted}`}
              >
                Gastos Cortáveis
              </span>
              <span className="text-xs font-semibold text-amber-500 mm-mono">
                +{formatBRL(economiaPotencial)} recuperáveis
              </span>
            </div>
            <div className="space-y-2">
              {cortaveis.map((tx) => (
                <div
                  key={tx.id}
                  className={`px-4 py-3 rounded-xl border flex items-center justify-between ${t.cardSubtle}`}
                >
                  <div>
                    <div className={`text-sm font-medium ${t.textPrimary}`}>{tx.title}</div>
                    <div className={`text-[11px] ${t.textMuted}`}>
                      {tx.category} • {tx.bank}
                    </div>
                  </div>
                  <span className={`text-sm font-semibold mm-mono ${t.textPrimary}`}>
                    {formatBRL(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className={`w-full mt-8 py-3 rounded-xl text-sm cursor-pointer transition ${t.btnPrimary}`}
        >
          Entendido
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 6. ABA A — VISÃO GERAL
// ============================================================================

function DashboardView({
  isDark,
  connectedBankIds,
  userDebts,
  transactions,
  cashExpenses,
  onOpenSync,
  onGoToKanban,
}) {
  const t = getTokens(isDark);
  const [hideAmounts, setHideAmounts] = useState(false);
  const [txFilter, setTxFilter] = useState('all');
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);

  const connectedBanks = useMemo(
    () => BANKS_CATALOG.filter((b) => connectedBankIds.includes(b.id)),
    [connectedBankIds]
  );

  const saldoTotal = useMemo(
    () => connectedBanks.reduce((sum, b) => sum + b.balance, 0),
    [connectedBanks]
  );

  const comprometido = useMemo(
    () => userDebts.filter((d) => d.status !== 'pago').reduce((sum, d) => sum + d.amount, 0),
    [userDebts]
  );

  const totalFisico = useMemo(
    () => cashExpenses.reduce((sum, g) => sum + g.amount, 0),
    [cashExpenses]
  );

  const saldoLivre = saldoTotal - comprometido - totalFisico;

  const semaforo = useMemo(
    () =>
      computeSemaforo({
        saldoTotal,
        saldoLivre,
        userDebts,
        connectedCount: connectedBanks.length,
      }),
    [saldoTotal, saldoLivre, userDebts, connectedBanks.length]
  );

  const cortaveis = useMemo(() => transactions.filter((tx) => tx.cortavel), [transactions]);
  const visibleTransactions = txFilter === 'cortaveis' ? cortaveis : transactions;

  const mostUrgentDebt = useMemo(() => {
    const open = userDebts.filter((d) => d.status !== 'pago');
    if (open.length === 0) return null;
    const priority = { atrasado: 0, fazer_extra: 1, a_pagar: 2 };
    return [...open].sort((a, b) => {
      if (priority[a.status] !== priority[b.status]) {
        return priority[a.status] - priority[b.status];
      }
      return (a.dueDate || '').localeCompare(b.dueDate || '');
    })[0];
  }, [userDebts]);

  const positiveFree = Math.max(0, saldoLivre);
  const pulseSum = Math.max(1, positiveFree + comprometido + totalFisico);
  const freePct = (positiveFree / pulseSum) * 100;
  const committedPct = (comprometido / pulseSum) * 100;
  const cashPct = (totalFisico / pulseSum) * 100;

  return (
    <div className="space-y-8">
      <SemaforoDiagnosticModal
        isDark={isDark}
        open={diagnosticOpen}
        onClose={() => setDiagnosticOpen(false)}
        semaforo={semaforo}
        saldoTotal={saldoTotal}
        comprometido={comprometido}
        totalFisico={totalFisico}
        saldoLivre={saldoLivre}
        cortaveis={cortaveis}
      />

      {/* ZONA 1: HERO BALANCE CARD */}
      <section className={`rounded-3xl border p-7 sm:p-9 ${t.card}`}>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5">
            <span className={`text-xs font-medium uppercase tracking-[0.14em] ${t.textMuted}`}>
              Saldo Livre Real
            </span>
            <button
              type="button"
              onClick={() => setHideAmounts((prev) => !prev)}
              className={`p-1.5 rounded-lg transition cursor-pointer ${t.hoverRow} ${t.textMuted}`}
              aria-label={hideAmounts ? 'Mostrar valores' : 'Ocultar valores'}
            >
              {hideAmounts ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDiagnosticOpen(true)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium transition cursor-pointer hover:opacity-85 ${
              isDark ? semaforo.pillDark : semaforo.pillLight
            }`}
          >
            <span className="relative flex h-2 w-2">
              {semaforo.pulse && (
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: semaforo.dotColor }}
                />
              )}
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: semaforo.dotColor }}
              />
            </span>
            <span>Semáforo: {semaforo.label}</span>
            <Info className="w-3.5 h-3.5 opacity-70" />
          </button>
        </div>

        <div className="mb-7">
          <div
            className={`text-4xl sm:text-5xl font-semibold tracking-[-0.03em] mm-mono ${
              saldoLivre < 0 && !hideAmounts ? 'text-red-500' : t.textPrimary
            }`}
          >
            {formatBRL(saldoLivre, hideAmounts)}
          </div>
          <p className={`text-xs mt-2.5 ${t.textSecondary}`}>
            Consolidado de {formatBRL(saldoTotal, hideAmounts)} após{' '}
            {formatBRL(comprometido, hideAmounts)} do Kanban e{' '}
            {formatBRL(totalFisico, hideAmounts)} em espécie.
          </p>
        </div>

        <div className={`pt-6 border-t flex items-center gap-3 overflow-x-auto pb-1 ${t.border}`}>
          {connectedBanks.length === 0 ? (
            <button
              type="button"
              onClick={onOpenSync}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs cursor-pointer transition ${t.btnEmerald}`}
            >
              <Plus className="w-4 h-4" />
              <span>Autorizar primeiro banco via Open Finance</span>
            </button>
          ) : (
            <React.Fragment>
              {connectedBanks.map((bank) => (
                <div
                  key={bank.id}
                  className={`shrink-0 px-4 py-2.5 rounded-2xl border flex items-center gap-3 ${t.cardSubtle}`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: bank.color }}
                  />
                  <div>
                    <div className={`text-xs font-semibold leading-tight ${t.textPrimary}`}>
                      {bank.name}
                    </div>
                    <div className={`text-[10px] mm-mono ${t.textMuted}`}>
                      {bank.maskedAccount}
                    </div>
                  </div>
                  <div
                    className={`pl-3 ml-1 border-l text-xs font-semibold mm-mono ${t.border} ${t.textPrimary}`}
                  >
                    {formatBRL(bank.balance, hideAmounts)}
                  </div>
                </div>
              ))}

              {connectedBanks.length < BANKS_CATALOG.length && (
                <button
                  type="button"
                  onClick={onOpenSync}
                  className={`shrink-0 px-3.5 py-2.5 rounded-2xl border border-dashed text-xs font-medium inline-flex items-center gap-1.5 transition cursor-pointer ${
                    isDark
                      ? 'border-emerald-900 text-emerald-400 hover:bg-emerald-950/40'
                      : 'border-stone-300 text-emerald-700 hover:bg-emerald-50/70'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Conectar</span>
                </button>
              )}
            </React.Fragment>
          )}
        </div>
      </section>

      {/* ZONAS 2 & 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <section className={`lg:col-span-7 rounded-3xl border p-6 sm:p-8 ${t.card}`}>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className={`text-base font-semibold tracking-tight ${t.textPrimary}`}>
                Movimentações Recentes
              </h2>
              <p className={`text-xs mt-0.5 ${t.textSecondary}`}>Extrato Open Finance</p>
            </div>

            <div
              className={`inline-flex p-1 rounded-xl border ${
                isDark ? 'bg-[#090D0B] border-emerald-950' : 'bg-[#F4F5F2] border-stone-200/80'
              }`}
            >
              {[
                { id: 'all', label: 'Todas' },
                { id: 'cortaveis', label: `Cortáveis (${cortaveis.length})` },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTxFilter(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    txFilter === opt.id
                      ? isDark
                        ? 'bg-[#19231E] text-white'
                        : 'bg-white text-[#0B1F16] shadow-sm'
                      : t.textSecondary
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className={`divide-y ${t.divide}`}>
            {visibleTransactions.map((tx) => (
              <div
                key={tx.id}
                className={`py-4 flex items-center justify-between gap-4 -mx-3 px-3 rounded-2xl transition ${t.hoverRow}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      tx.cortavel
                        ? isDark
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-amber-50 text-amber-600'
                        : isDark
                        ? 'bg-emerald-950/60 text-emerald-300'
                        : 'bg-[#F4F5F2] text-[#3F5349]'
                    }`}
                  >
                    {tx.cortavel ? (
                      <Scissors className="w-4 h-4" />
                    ) : (
                      <CreditCard className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium truncate ${t.textPrimary}`}>
                        {tx.title}
                      </span>
                      {tx.cortavel && (
                        <span
                          className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${
                            isDark
                              ? 'bg-amber-500/15 text-amber-300'
                              : 'bg-amber-50 text-amber-700 border border-amber-200/70'
                          }`}
                        >
                          Cortável
                        </span>
                      )}
                    </div>
                    <div className={`text-xs mt-0.5 ${t.textMuted}`}>
                      {tx.category} • {tx.date}
                    </div>
                  </div>
                </div>

                <span className={`text-sm font-semibold mm-mono shrink-0 ${t.textPrimary}`}>
                  - {formatBRL(tx.amount, hideAmounts)}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          className={`lg:col-span-5 rounded-3xl border p-6 sm:p-8 flex flex-col gap-7 ${t.card}`}
        >
          <div>
            <h2 className={`text-base font-semibold tracking-tight ${t.textPrimary}`}>
              Pulso do Mês
            </h2>
            <p className={`text-xs mt-0.5 ${t.textSecondary}`}>
              Distribuição proporcional do seu saldo consolidado
            </p>

            <div className="mt-5">
              <div
                className={`w-full h-3 rounded-full overflow-hidden flex gap-0.5 ${
                  isDark ? 'bg-[#090D0B]' : 'bg-stone-100'
                }`}
              >
                <div
                  className="h-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${freePct}%` }}
                  title="Saldo Livre"
                />
                <div
                  className="h-full bg-amber-500 transition-all duration-500"
                  style={{ width: `${committedPct}%` }}
                  title="Comprometido"
                />
                <div
                  className="h-full bg-sky-500 transition-all duration-500"
                  style={{ width: `${cashPct}%` }}
                  title="Dinheiro Físico"
                />
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4">
                <div>
                  <span className={`flex items-center gap-1.5 text-[11px] ${t.textMuted}`}>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Livre
                  </span>
                  <span className={`text-xs font-semibold mm-mono mt-0.5 block ${t.textPrimary}`}>
                    {formatBRL(saldoLivre, hideAmounts)}
                  </span>
                </div>
                <div>
                  <span className={`flex items-center gap-1.5 text-[11px] ${t.textMuted}`}>
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    Kanban
                  </span>
                  <span className={`text-xs font-semibold mm-mono mt-0.5 block ${t.textPrimary}`}>
                    {formatBRL(comprometido, hideAmounts)}
                  </span>
                </div>
                <div>
                  <span className={`flex items-center gap-1.5 text-[11px] ${t.textMuted}`}>
                    <span className="w-2 h-2 rounded-full bg-sky-500" />
                    Espécie
                  </span>
                  <span className={`text-xs font-semibold mm-mono mt-0.5 block ${t.textPrimary}`}>
                    {formatBRL(totalFisico, hideAmounts)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className={`pt-6 border-t ${t.border}`}>
            <div className="flex items-center justify-between mb-3">
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${t.textMuted}`}
              >
                Próximo Vencimento
              </span>
              <button
                type="button"
                onClick={onGoToKanban}
                className="text-xs font-medium text-emerald-500 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Ver Kanban</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {mostUrgentDebt ? (
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${t.cardSubtle}`}
              >
                <div className="min-w-0">
                  <div className={`text-sm font-semibold truncate ${t.textPrimary}`}>
                    {mostUrgentDebt.title}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`inline-flex items-center gap-1 text-[11px] ${t.textMuted}`}>
                      <Calendar className="w-3 h-3" />
                      {formatDateBR(mostUrgentDebt.dueDate)}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        mostUrgentDebt.status === 'atrasado'
                          ? 'bg-red-500/15 text-red-500'
                          : mostUrgentDebt.status === 'fazer_extra'
                          ? 'bg-amber-500/15 text-amber-500'
                          : 'bg-stone-500/15 text-stone-500'
                      }`}
                    >
                      {mostUrgentDebt.status === 'atrasado'
                        ? 'Atrasado'
                        : mostUrgentDebt.status === 'fazer_extra'
                        ? 'Fazer Extra'
                        : 'A Pagar'}
                    </span>
                  </div>
                </div>
                <span className={`text-sm font-semibold mm-mono shrink-0 ${t.textPrimary}`}>
                  {formatBRL(mostUrgentDebt.amount, hideAmounts)}
                </span>
              </div>
            ) : (
              <div className={`p-4 rounded-2xl border text-xs text-center ${t.cardSubtle}`}>
                Nenhuma conta pendente neste mês.
              </div>
            )}
          </div>

          <div className={`pt-5 border-t ${t.border}`}>
            <div className="flex items-center justify-between mb-3">
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${t.textMuted}`}
              >
                Mercado (API)
              </span>
              <span className={`text-[10px] flex items-center gap-1 ${t.textMuted}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                AwesomeAPI
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {MARKET_TICKERS.map((tk) => (
                <div key={tk.code} className={`px-3 py-2 rounded-xl border ${t.cardSubtle}`}>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className={`font-semibold ${t.textMuted}`}>{tk.code}</span>
                    <span className={tk.positive ? 'text-emerald-500' : 'text-red-400'}>
                      {tk.change}
                    </span>
                  </div>
                  <div className={`text-xs font-semibold mm-mono mt-0.5 ${t.textPrimary}`}>
                    {tk.code === 'BTC' ? '498,5k' : formatBRL(tk.value).replace('R$\u00a0', '')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// ============================================================================
// 7. ABA B — CONTAS & DÍVIDAS (KANBAN)
// ============================================================================

function KanbanView({ isDark, userDebts, onAddDebt, onMoveDebt, onDeleteDebt }) {
  const t = getTokens(isDark);
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('2026-12-15');
  const [status, setStatus] = useState('a_pagar');
  const [formError, setFormError] = useState('');
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    const parsed = parseCurrencyInput(amount);
    if (!title.trim()) {
      setFormError('Informe o nome da conta.');
      return;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setFormError('Informe um valor válido.');
      return;
    }
    onAddDebt({ title: title.trim(), amount: parsed, dueDate, status });
    setTitle('');
    setAmount('');
    setStatus('a_pagar');
    setModalOpen(false);
  };

  const moveStep = (debt, dir) => {
    const idx = KANBAN_COLUMNS.findIndex((c) => c.id === debt.status);
    const next = idx + dir;
    if (next >= 0 && next < KANBAN_COLUMNS.length) {
      onMoveDebt(debt.id, KANBAN_COLUMNS[next].id);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-semibold tracking-tight ${t.textPrimary}`}>
            Contas & Dívidas
          </h1>
          <p className={`text-sm mt-0.5 ${t.textSecondary}`}>
            Arraste cartões entre colunas para atualizar seu Saldo Livre e Semáforo em tempo real.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className={`self-start sm:self-auto px-4 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 transition cursor-pointer ${t.btnEmerald}`}
        >
          <Plus className="w-4 h-4" />
          <span>Nova Conta</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
        {KANBAN_COLUMNS.map((col, colIdx) => {
          const items = userDebts.filter((d) => d.status === col.id);
          const colTotal = items.reduce((s, d) => s + d.amount, 0);
          const isOver = dragOverCol === col.id;

          return (
            <div
              key={col.id}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragOverCol !== col.id) setDragOverCol(col.id);
              }}
              onDragLeave={() => setDragOverCol(null)}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData('text/plain') || draggedId;
                if (id) onMoveDebt(id, col.id);
                setDraggedId(null);
                setDragOverCol(null);
              }}
              className={`rounded-3xl border p-4 min-h-[320px] transition ${
                isOver
                  ? isDark
                    ? 'bg-emerald-500/10 border-emerald-400/60 border-dashed'
                    : 'bg-emerald-50/70 border-emerald-400 border-dashed'
                  : isDark
                  ? 'bg-[#0E1411] border-emerald-950/70'
                  : 'bg-[#ECEEE9]/75 border-stone-200/70'
              }`}
            >
              <div className="flex items-center justify-between px-1 mb-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: col.dot }} />
                  <h3 className={`text-sm font-semibold ${t.textPrimary}`}>{col.title}</h3>
                </div>
                <span className={`text-xs mm-mono ${t.textMuted}`}>{items.length}</span>
              </div>

              <div className={`text-xs mm-mono px-1 mb-4 ${t.textSecondary}`}>
                {formatBRL(colTotal)}
              </div>

              <div className="space-y-3">
                {items.length === 0 ? (
                  <div
                    className={`py-10 px-4 rounded-2xl border border-dashed text-center text-xs ${
                      isDark
                        ? 'border-emerald-950 text-[#55645C]'
                        : 'border-stone-300/80 text-stone-400'
                    }`}
                  >
                    Solte um cartão aqui
                  </div>
                ) : (
                  items.map((debt) => (
                    <div
                      key={debt.id}
                      draggable
                      onDragStart={(e) => {
                        setDraggedId(debt.id);
                        e.dataTransfer.setData('text/plain', debt.id);
                      }}
                      onDragEnd={() => {
                        setDraggedId(null);
                        setDragOverCol(null);
                      }}
                      className={`group rounded-2xl border p-4 transition cursor-grab active:cursor-grabbing ${t.card} ${
                        draggedId === debt.id ? 'opacity-45 scale-[0.98]' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <div className="flex items-start gap-1.5 min-w-0">
                          <GripVertical className={`w-4 h-4 shrink-0 mt-0.5 ${t.textMuted}`} />
                          <span className={`text-sm font-medium leading-snug ${t.textPrimary}`}>
                            {debt.title}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteDebt(debt.id)}
                          className={`opacity-60 group-hover:opacity-100 p-1 rounded-lg transition cursor-pointer ${t.textMuted} hover:text-red-500`}
                          aria-label={`Excluir ${debt.title}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className={`text-lg font-semibold mm-mono pl-5 mb-3.5 ${t.textPrimary}`}>
                        {formatBRL(debt.amount)}
                      </div>

                      <div className={`flex items-center justify-between pt-3 border-t ${t.border}`}>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] ${t.textMuted}`}
                        >
                          <Calendar className="w-3 h-3" />
                          {formatDateBR(debt.dueDate)}
                        </span>

                        <div className="flex items-center gap-1 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition">
                          <button
                            type="button"
                            disabled={colIdx === 0}
                            onClick={() => moveStep(debt, -1)}
                            className={`p-1 rounded-lg border transition cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${t.btnSecondary}`}
                            aria-label="Mover para coluna anterior"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={colIdx === KANBAN_COLUMNS.length - 1}
                            onClick={() => moveStep(debt, 1)}
                            className={`p-1 rounded-lg border transition cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${t.btnSecondary}`}
                            aria-label="Mover para próxima coluna"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />
          <div
            className={`relative z-10 w-full max-w-md rounded-3xl border p-6 sm:p-7 shadow-2xl ${t.card}`}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className={`text-lg font-semibold ${t.textPrimary}`}>Nova Conta ou Dívida</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className={`p-1.5 rounded-xl cursor-pointer ${t.hoverRow} ${t.textSecondary}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                  Descrição
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Seguro do Carro, Faculdade..."
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                    Valor (R$)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="350,00"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm mm-mono focus:outline-none focus:ring-2 transition ${t.input}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                    Vencimento
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                  Coluna inicial
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
                >
                  {KANBAN_COLUMNS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {formError && <p className="text-xs text-red-500 font-medium">{formError}</p>}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm cursor-pointer transition ${t.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2.5 rounded-xl text-sm cursor-pointer transition ${t.btnEmerald}`}
                >
                  Salvar Conta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 8. ABA C — FAMÍLIA (DIAGRAMA EM ÁRVORE + ANÁLISE DE IMPACTO DONUT)
// ============================================================================

function FamiliaView({ isDark, members, onAddMember, onDeleteMember }) {
  const t = getTokens(isDark);
  const [selectedId, setSelectedId] = useState(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newSpend, setNewSpend] = useState('');
  const [formError, setFormError] = useState('');

  const totalSpend = useMemo(
    () => members.reduce((sum, m) => sum + m.monthlySpend, 0),
    [members]
  );

  const selectedIndex = useMemo(
    () => members.findIndex((m) => m.id === selectedId),
    [members, selectedId]
  );

  const selectedMember = selectedIndex >= 0 ? members[selectedIndex] : null;
  const selectedPct =
    selectedMember && totalSpend > 0 ? (selectedMember.monthlySpend / totalSpend) * 100 : 100;

  const count = members.length;
  const getMemberX = (idx) => ((idx + 0.5) / Math.max(1, count)) * 1000;
  const firstX = getMemberX(0);
  const lastX = getMemberX(count - 1);
  const activeX = selectedIndex >= 0 ? getMemberX(selectedIndex) : null;

  const radius = 64;
  const circumference = 2 * Math.PI * radius;

  const donutSegments = useMemo(() => {
    if (totalSpend <= 0) return [];
    let offsetAcc = 0;
    return members.map((m) => {
      const fraction = m.monthlySpend / totalSpend;
      const length = fraction * circumference;
      const seg = { ...m, fraction, length, offset: offsetAcc };
      offsetAcc += length;
      return seg;
    });
  }, [members, totalSpend, circumference]);

  const handleInviteSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    const parsedSpend = parseCurrencyInput(newSpend);
    if (!newName.trim() || !newRole.trim()) {
      setFormError('Informe nome e parentesco.');
      return;
    }
    if (!Number.isFinite(parsedSpend) || parsedSpend <= 0) {
      setFormError('Informe um gasto mensal válido.');
      return;
    }

    const id = onAddMember({
      name: newName.trim(),
      role: newRole.trim(),
      monthlySpend: parsedSpend,
      color: FAMILY_COLORS[members.length % FAMILY_COLORS.length],
    });
    setSelectedId(id);
    setNewName('');
    setNewRole('');
    setNewSpend('');
    setInviteOpen(false);
  };

  const toggleSelect = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-semibold tracking-tight ${t.textPrimary}`}>
            Gastos Familiares em Árvore
          </h1>
          <p className={`text-sm mt-0.5 ${t.textSecondary}`}>
            Clique em qualquer membro abaixo para ver o impacto dele no total do grupo
          </p>
        </div>

        <button
          type="button"
          onClick={() => setInviteOpen(true)}
          className={`self-start sm:self-auto px-4 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 transition cursor-pointer ${t.btnEmerald}`}
        >
          <UserPlus className="w-4 h-4" />
          <span>Convidar Membro</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className={`xl:col-span-8 rounded-3xl border p-6 sm:p-8 ${t.card}`}>
          <div className="overflow-x-auto pb-2">
            <div style={{ minWidth: count > 3 ? `${Math.max(580, count * 145)}px` : '100%' }}>
              {/* NÓ RAIZ */}
              <div className="flex justify-center">
                <div
                  className="w-full max-w-lg rounded-2xl p-6 text-white relative overflow-hidden shadow-md border border-emerald-400/20"
                  style={{
                    background: 'linear-gradient(145deg, #072318 0%, #0D3B28 100%)',
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300/90 mb-1.5">
                        <Users className="w-3.5 h-3.5" />
                        <span>GASTO TOTAL DA FAMÍLIA</span>
                      </div>
                      <div className="text-3xl sm:text-4xl font-semibold tracking-tight mm-mono text-white">
                        {formatBRL(totalSpend)}
                      </div>
                      <p className="text-xs text-emerald-200/70 mt-1">
                        {members.length} membros ativos no grupo
                      </p>
                    </div>

                    {selectedMember && (
                      <div className="px-3.5 py-2.5 rounded-xl bg-emerald-400/15 border border-emerald-400/30 text-right">
                        <span className="block text-[10px] uppercase tracking-wider text-emerald-200/80 font-medium">
                          Impacto de {selectedMember.name.split(' ')[0]}
                        </span>
                        <span className="block text-xl font-bold text-emerald-300 mm-mono leading-tight mt-0.5">
                          +{selectedPct.toFixed(1)}%
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5">
                    <div className="w-full h-2.5 rounded-full bg-black/30 overflow-hidden flex gap-0.5 p-0.5">
                      {members.map((m) => {
                        const pct = totalSpend > 0 ? (m.monthlySpend / totalSpend) * 100 : 0;
                        const isDimmed = selectedMember && selectedMember.id !== m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => toggleSelect(m.id)}
                            style={{
                              width: `${pct}%`,
                              backgroundColor: m.color,
                              opacity: isDimmed ? 0.25 : 1,
                            }}
                            title={`${m.name}: ${pct.toFixed(1)}%`}
                            className="h-full rounded-full transition-all duration-300 cursor-pointer"
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* RAMOS SVG DA ÁRVORE */}
              <div className="relative w-full h-20 select-none" aria-hidden="true">
                <svg
                  viewBox="0 0 1000 80"
                  preserveAspectRatio="none"
                  className="w-full h-full block overflow-visible"
                >
                  <line
                    x1="500"
                    y1="0"
                    x2="500"
                    y2="40"
                    stroke={isDark ? '#1E352B' : '#CBD5CE'}
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                    strokeOpacity={selectedMember ? 0.35 : 0.9}
                  />

                  {count > 1 && (
                    <line
                      x1={firstX}
                      y1="40"
                      x2={lastX}
                      y2="40"
                      stroke={isDark ? '#1E352B' : '#CBD5CE'}
                      strokeWidth="2.5"
                      vectorEffect="non-scaling-stroke"
                      strokeOpacity={selectedMember ? 0.3 : 0.9}
                    />
                  )}

                  {members.map((m, idx) => {
                    const x = getMemberX(idx);
                    const isSelected = selectedMember?.id === m.id;
                    return (
                      <line
                        key={m.id}
                        x1={x}
                        y1="40"
                        x2={x}
                        y2="80"
                        stroke={isDark ? '#1E352B' : '#CBD5CE'}
                        strokeWidth="2.5"
                        vectorEffect="non-scaling-stroke"
                        strokeOpacity={selectedMember && !isSelected ? 0.22 : 0.9}
                      />
                    );
                  })}

                  {activeX !== null && (
                    <path
                      d={`M 500 0 L 500 40 L ${activeX} 40 L ${activeX} 80`}
                      fill="none"
                      stroke={isDark ? '#34D399' : '#10B981'}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  )}
                </svg>

                <div
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                    selectedMember
                      ? 'bg-emerald-400 border-emerald-950 shadow-[0_0_12px_rgba(52,211,153,0.7)]'
                      : isDark
                      ? 'bg-[#111714] border-emerald-500/70'
                      : 'bg-white border-emerald-500'
                  }`}
                />
              </div>

              {/* FILEIRA DE MEMBROS */}
              <div
                className="grid gap-3.5"
                style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
              >
                {members.map((member) => {
                  const isSelected = selectedMember?.id === member.id;
                  const isDimmed = selectedMember && !isSelected;
                  const pct =
                    totalSpend > 0 ? ((member.monthlySpend / totalSpend) * 100).toFixed(1) : '0.0';

                  return (
                    <div
                      key={member.id}
                      onClick={() => toggleSelect(member.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleSelect(member.id);
                        }
                      }}
                      className={`rounded-2xl border p-4 transition-all duration-200 cursor-pointer relative flex flex-col justify-between ${
                        isSelected
                          ? isDark
                            ? 'bg-[#122019] border-emerald-400 ring-2 ring-emerald-400/25 shadow-lg -translate-y-0.5'
                            : 'bg-emerald-50/60 border-emerald-500 ring-2 ring-emerald-500/20 shadow-md -translate-y-0.5'
                          : isDimmed
                          ? `${t.cardSubtle} opacity-55 hover:opacity-90`
                          : `${t.cardSubtle} ${t.hoverRow}`
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-4">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="w-9 h-9 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm"
                            style={{ backgroundColor: member.color }}
                          >
                            {member.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <div
                              className={`text-xs sm:text-sm font-semibold truncate ${t.textPrimary}`}
                            >
                              {member.name}
                            </div>
                            <div className={`text-[11px] truncate ${t.textMuted}`}>
                              {member.role}
                            </div>
                          </div>
                        </div>

                        {isSelected ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : !member.isSelf ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (selectedId === member.id) setSelectedId(null);
                              onDeleteMember(member.id);
                            }}
                            className={`p-1 rounded-lg opacity-50 hover:opacity-100 transition cursor-pointer ${t.textMuted} hover:text-red-500`}
                            aria-label={`Remover ${member.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        ) : null}
                      </div>

                      <div>
                        <span
                          className={`block text-[10px] uppercase tracking-wider mb-0.5 ${t.textMuted}`}
                        >
                          Gasto no mês
                        </span>
                        <div className={`text-base font-semibold mm-mono ${t.textPrimary}`}>
                          {formatBRL(member.monthlySpend)}
                        </div>
                        <span
                          className={`inline-block mt-2 text-[11px] font-medium px-2 py-0.5 rounded-full mm-num ${
                            isSelected
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : isDark
                              ? 'bg-emerald-950/70 text-[#94A39B]'
                              : 'bg-stone-200/70 text-[#52655B]'
                          }`}
                        >
                          {pct}% do total
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ANÁLISE DE IMPACTO */}
        <div
          className={`xl:col-span-4 rounded-3xl border p-6 sm:p-7 flex flex-col justify-between ${t.card}`}
        >
          <div className="flex items-center justify-between gap-2 mb-6">
            <h2 className={`text-base font-semibold tracking-tight ${t.textPrimary}`}>
              Análise de Impacto
            </h2>
            {selectedMember && (
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${t.btnSecondary}`}
              >
                Ver Todos
              </button>
            )}
          </div>

          <div className="flex justify-center my-2">
            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke={isDark ? '#18221D' : '#ECEEE9'}
                  strokeWidth="14"
                />

                {selectedMember ? (
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke={selectedMember.color}
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray={`${(selectedPct / 100) * circumference} ${circumference}`}
                    className="transition-all duration-500 ease-out"
                  />
                ) : (
                  donutSegments.map((seg) => (
                    <circle
                      key={seg.id}
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="14"
                      strokeDasharray={`${Math.max(0, seg.length - 2)} ${circumference}`}
                      strokeDashoffset={-seg.offset}
                      onClick={() => setSelectedId(seg.id)}
                      className="transition-all duration-500 cursor-pointer hover:opacity-85"
                    />
                  ))
                )}
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className={`text-2xl font-bold mm-mono ${t.textPrimary}`}>
                  {selectedMember ? `${selectedPct.toFixed(1)}%` : '100%'}
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.14em] mt-0.5 ${t.textMuted}`}
                >
                  DO TOTAL
                </span>
              </div>
            </div>
          </div>

          {selectedMember ? (
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full text-white font-bold text-sm flex items-center justify-center shrink-0"
                  style={{ backgroundColor: selectedMember.color }}
                >
                  {selectedMember.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className={`text-base font-semibold leading-tight ${t.textPrimary}`}>
                    {selectedMember.name}
                  </div>
                  <div className={`text-xs ${t.textSecondary}`}>{selectedMember.role}</div>
                </div>
              </div>

              <div className={`p-4 rounded-2xl border ${t.cardSubtle}`}>
                <span className={`text-[11px] uppercase tracking-wider block ${t.textMuted}`}>
                  Gasto Mensal Registrado
                </span>
                <div className={`text-2xl font-semibold mm-mono mt-1 ${t.textPrimary}`}>
                  {formatBRL(selectedMember.monthlySpend)}
                </div>
                <span className={`text-xs block mt-0.5 ${t.textSecondary}`}>
                  de {formatBRL(totalSpend)}
                </span>

                <div
                  className={`w-full h-2 rounded-full overflow-hidden mt-3.5 ${
                    isDark ? 'bg-[#090D0B]' : 'bg-stone-200/80'
                  }`}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${selectedPct}%`,
                      backgroundColor: selectedMember.color,
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-2">
              <div
                className={`text-[11px] uppercase tracking-[0.12em] font-semibold mb-2 ${t.textMuted}`}
              >
                Clique em um integrante
              </div>
              {members.map((m) => {
                const pct =
                  totalSpend > 0 ? ((m.monthlySpend / totalSpend) * 100).toFixed(1) : '0.0';
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedId(m.id)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border flex items-center justify-between text-left transition cursor-pointer ${t.cardSubtle} ${t.hoverRow}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: m.color }}
                      />
                      <span className={`text-xs font-medium truncate ${t.textPrimary}`}>
                        {m.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className={`text-xs font-semibold mm-mono ${t.textPrimary}`}>
                        {formatBRL(m.monthlySpend)}
                      </span>
                      <span className={`text-[11px] mm-num w-10 text-right ${t.textMuted}`}>
                        {pct}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {inviteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-sm"
            onClick={() => setInviteOpen(false)}
          />
          <div
            className={`relative z-10 w-full max-w-md rounded-3xl border p-6 sm:p-7 shadow-2xl ${t.card}`}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className={`text-lg font-semibold ${t.textPrimary}`}>Convidar Membro</h3>
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                className={`p-1.5 rounded-xl cursor-pointer ${t.hoverRow} ${t.textSecondary}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleInviteSubmit} className="space-y-4">
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                  Nome do integrante
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ex: Pedro"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                    Parentesco
                  </label>
                  <input
                    type="text"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    placeholder="Ex: Irmão, Cônjuge"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                    Gasto mensal (R$)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={newSpend}
                    onChange={(e) => setNewSpend(e.target.value)}
                    placeholder="450,00"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm mm-mono focus:outline-none focus:ring-2 transition ${t.input}`}
                  />
                </div>
              </div>

              {formError && <p className="text-xs text-red-500 font-medium">{formError}</p>}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setInviteOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm cursor-pointer transition ${t.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2.5 rounded-xl text-sm cursor-pointer transition ${t.btnEmerald}`}
                >
                  Adicionar à Árvore
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 9. ABA D — DINHEIRO FÍSICO (+ SIMULADOR WHATSAPP BOT)
// ============================================================================

const QUICK_CHIPS = ['Gastei 32 na padaria', 'Uber 45,50', 'Feira 80'];

function DinheiroFisicoView({ isDark, cashExpenses, onAddCashExpense, onDeleteCashExpense }) {
  const t = getTokens(isDark);
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('Alimentação');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const [botInput, setBotInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'bot-welcome',
      sender: 'bot',
      text: 'Olá! Envie frases naturais como "Gastei 32 na padaria" ou "Feira 80" e eu lanço automaticamente nos seus gastos em dinheiro.',
      time: '07:10',
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const totalCash = useMemo(
    () => cashExpenses.reduce((sum, item) => sum + item.amount, 0),
    [cashExpenses]
  );

  const handleManualAdd = (e) => {
    e.preventDefault();
    setError('');
    const parsed = parseCurrencyInput(amount);
    if (!desc.trim()) {
      setError('Digite uma descrição.');
      return;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError('Digite um valor válido.');
      return;
    }
    onAddCashExpense({ description: desc.trim(), category, amount: parsed, origin: 'APP_WEB' });
    setDesc('');
    setAmount('');
  };

  const sendBotMessage = (preset) => {
    const text = (preset ?? botInput).trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const parsed = parseWhatsAppMessage(text);

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text, time: now };
    let replyMsg;

    if (parsed) {
      onAddCashExpense({
        description: parsed.description,
        category: parsed.category,
        amount: parsed.amount,
        origin: 'WHATSAPP_BOT',
      });
      replyMsg = {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: `Confirmado! "${parsed.description}" (${parsed.category}) de ${formatBRL(
          parsed.amount
        )} adicionado e abatido do seu Saldo Livre.`,
        time: now,
      };
    } else {
      replyMsg = {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: 'Não encontrei um valor nessa mensagem. Tente algo como "Uber 45,50" ou "Feira 80".',
        time: now,
      };
    }

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setBotInput('');
  };

  return (
    <div className="space-y-7">
      <div>
        <h1 className={`text-2xl font-semibold tracking-tight ${t.textPrimary}`}>Dinheiro Físico</h1>
        <p className={`text-sm mt-0.5 ${t.textSecondary}`}>
          Registre pagamentos em espécie e mantenha seu Saldo Livre Real sempre exato.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className={`rounded-3xl border p-6 sm:p-7 ${t.card}`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <span
                  className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${t.textMuted}`}
                >
                  Total em Espécie no Mês
                </span>
                <div className={`text-3xl font-semibold mm-mono mt-1 ${t.textPrimary}`}>
                  {formatBRL(totalCash)}
                </div>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                <Banknote className="w-5 h-5" />
              </div>
            </div>

            <form onSubmit={handleManualAdd} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <input
                type="text"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Descrição (ex: Pastel, Feira...)"
                className={`sm:col-span-5 px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`sm:col-span-3 px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
              >
                <option value="Alimentação">Alimentação</option>
                <option value="Transporte">Transporte</option>
                <option value="Saúde">Saúde</option>
                <option value="Lazer">Lazer</option>
                <option value="Geral">Geral</option>
              </select>
              <input
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Valor"
                className={`sm:col-span-2 px-3 py-2.5 rounded-xl border text-sm mm-mono focus:outline-none focus:ring-2 transition ${t.input}`}
              />
              <button
                type="submit"
                className={`sm:col-span-2 py-2.5 px-3 rounded-xl text-sm inline-flex items-center justify-center gap-1 cursor-pointer transition ${t.btnEmerald}`}
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </form>
            {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
          </div>

          <div className={`rounded-3xl border p-6 sm:p-7 ${t.card}`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-sm font-semibold ${t.textPrimary}`}>Lançamentos Recentes</h2>
              <span className={`text-xs mm-mono ${t.textMuted}`}>{cashExpenses.length} itens</span>
            </div>

            {cashExpenses.length === 0 ? (
              <div
                className={`py-10 rounded-2xl border border-dashed text-center text-xs ${t.cardSubtle}`}
              >
                Nenhum gasto em espécie registrado.
              </div>
            ) : (
              <div className={`divide-y ${t.divide}`}>
                {cashExpenses.map((item) => (
                  <div key={item.id} className="py-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium truncate ${t.textPrimary}`}>
                          {item.description}
                        </span>
                        <span
                          className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                            item.origin === 'WHATSAPP_BOT'
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : isDark
                              ? 'bg-emerald-950/70 text-[#94A39B]'
                              : 'bg-stone-100 text-stone-600'
                          }`}
                        >
                          {item.origin === 'WHATSAPP_BOT' ? 'WhatsApp' : 'Manual'}
                        </span>
                      </div>
                      <div className={`text-xs mt-0.5 ${t.textMuted}`}>
                        {item.category} • {item.createdAt}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`text-sm font-semibold mm-mono ${t.textPrimary}`}>
                        - {formatBRL(item.amount)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteCashExpense(item.id)}
                        className={`p-1.5 rounded-lg transition cursor-pointer ${t.textMuted} hover:text-red-500`}
                        aria-label={`Excluir ${item.description}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* SIMULADOR WHATSAPP BOT */}
        <div className={`lg:col-span-5 rounded-3xl border overflow-hidden flex flex-col ${t.card}`}>
          <div className="px-5 py-4 bg-[#0B2B1D] text-white flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-400/20 flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4 text-emerald-300" />
            </div>
            <div>
              <div className="text-sm font-semibold">MoneyMind WhatsApp Bot</div>
              <div className="text-[11px] text-emerald-200/75 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Online • Interpretação natural
              </div>
            </div>
          </div>

          <div
            className={`p-4 space-y-3 h-[290px] overflow-y-auto ${
              isDark ? 'bg-[#090D0B]' : 'bg-[#EFECE6]/55'
            }`}
          >
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      isUser
                        ? 'bg-[#059669] text-white rounded-br-sm'
                        : isDark
                        ? 'bg-[#151D19] border border-emerald-950 text-[#E5EAE6] rounded-bl-sm'
                        : 'bg-white border border-stone-200/80 text-[#0B1F16] rounded-bl-sm shadow-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span
                      className={`block text-[10px] text-right mt-1 ${
                        isUser ? 'text-emerald-100/75' : t.textMuted
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>

          <div className={`px-4 py-3 border-t flex flex-wrap gap-1.5 ${t.border}`}>
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendBotMessage(chip)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition cursor-pointer ${t.cardSubtle} ${t.hoverRow}`}
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendBotMessage();
            }}
            className={`p-3 border-t flex items-center gap-2 ${t.border}`}
          >
            <input
              type="text"
              value={botInput}
              onChange={(e) => setBotInput(e.target.value)}
              placeholder='Digite "Gastei 32 na padaria"...'
              className={`flex-1 px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 transition ${t.input}`}
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white transition cursor-pointer shrink-0"
              aria-label="Enviar"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. ABA E — ESTUDOS
// ============================================================================

function EstudosView({ isDark, userSalary, lessons, onToggleLesson }) {
  const t = getTokens(isDark);
  const [subTab, setSubTab] = useState('regra');

  const [salarySim, setSalarySim] = useState(userSalary || 4200);
  useEffect(() => {
    setSalarySim(userSalary || 4200);
  }, [userSalary]);

  const [initialAmount, setInitialAmount] = useState(1000);
  const [monthlyDeposit, setMonthlyDeposit] = useState(400);
  const [annualRate, setAnnualRate] = useState(11);
  const [months, setMonths] = useState(36);

  const [openLessonId, setOpenLessonId] = useState(lessons[0]?.id || null);

  const compoundData = useMemo(() => {
    const monthlyRate = Math.pow(1 + annualRate / 100, 1 / 12) - 1;
    const points = [];
    let balance = initialAmount;
    let invested = initialAmount;

    points.push({ month: 0, balance, invested });
    for (let m = 1; m <= months; m++) {
      balance = balance * (1 + monthlyRate) + monthlyDeposit;
      invested += monthlyDeposit;
      points.push({ month: m, balance, invested });
    }

    const last = points[points.length - 1];
    return {
      points,
      finalAmount: last.balance,
      totalInvested: last.invested,
      totalInterest: Math.max(0, last.balance - last.invested),
    };
  }, [initialAmount, monthlyDeposit, annualRate, months]);

  const chartPaths = useMemo(() => {
    const pts = compoundData.points;
    const maxVal = Math.max(1, compoundData.finalAmount);
    const w = 600;
    const h = 190;
    const padY = 14;

    const toX = (idx) => (idx / Math.max(1, pts.length - 1)) * w;
    const toY = (val) => h - padY - (val / maxVal) * (h - padY * 2);

    const balanceLine = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.balance).toFixed(1)}`)
      .join(' ');
    const investedLine = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.invested).toFixed(1)}`)
      .join(' ');
    const areaPath = `${balanceLine} L ${w} ${h} L 0 ${h} Z`;

    return { balanceLine, investedLine, areaPath, w, h };
  }, [compoundData]);

  const completedCount = lessons.filter((l) => l.completed).length;

  return (
    <div className="space-y-7 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-semibold tracking-tight ${t.textPrimary}`}>Estudos</h1>
          <p className={`text-sm mt-0.5 ${t.textSecondary}`}>
            Ferramentas práticas de educação financeira — uma por vez, sem ruído.
          </p>
        </div>

        <div
          className={`inline-flex p-1 rounded-2xl border self-start ${
            isDark ? 'bg-[#111714] border-emerald-950/90' : 'bg-white border-stone-200/80'
          }`}
        >
          {[
            { id: 'regra', label: 'Regra 50 / 30 / 20' },
            { id: 'juros', label: 'Juros Compostos' },
            { id: 'aulas', label: 'Micro-aulas' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                subTab === tab.id
                  ? isDark
                    ? 'bg-[#34D399] text-[#061810] font-semibold'
                    : 'bg-[#0B1F16] text-white font-semibold'
                  : t.textSecondary
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'regra' && (
        <div className={`rounded-3xl border p-6 sm:p-9 space-y-8 ${t.card}`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${t.textMuted}`}
              >
                Renda Mensal Líquida
              </span>
              <div className={`text-3xl sm:text-4xl font-semibold mm-mono mt-1 ${t.textPrimary}`}>
                {formatBRL(salarySim)}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs ${t.textSecondary}`}>Ajustar valor:</span>
              <input
                type="number"
                min="0"
                step="100"
                value={salarySim}
                onChange={(e) => setSalarySim(Math.max(0, Number(e.target.value) || 0))}
                className={`w-32 px-3 py-2 rounded-xl border text-sm mm-mono focus:outline-none focus:ring-2 ${t.input}`}
              />
            </div>
          </div>

          <input
            type="range"
            min="1200"
            max="20000"
            step="100"
            value={Math.min(20000, Math.max(1200, salarySim))}
            onChange={(e) => setSalarySim(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                pct: '50%',
                title: 'Essenciais',
                desc: 'Moradia, contas fixas, mercado e transporte.',
                amount: salarySim * 0.5,
                accent: '#10B981',
              },
              {
                pct: '30%',
                title: 'Estilo de Vida',
                desc: 'Lazer, delivery, assinaturas e compras livres.',
                amount: salarySim * 0.3,
                accent: '#F59E0B',
              },
              {
                pct: '20%',
                title: 'Reserva & Futuro',
                desc: 'Reserva de emergência e investimentos mensais.',
                amount: salarySim * 0.2,
                accent: '#0EA5E9',
              },
            ].map((b) => (
              <div
                key={b.title}
                className={`rounded-2xl border p-5 flex flex-col justify-between ${t.cardSubtle}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xs font-bold px-2.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: b.accent }}
                    >
                      {b.pct}
                    </span>
                    <span className={`text-xs font-medium ${t.textMuted}`}>{b.title}</span>
                  </div>
                  <div className={`text-2xl font-semibold mm-mono ${t.textPrimary}`}>
                    {formatBRL(b.amount)}
                  </div>
                </div>
                <p className={`text-xs leading-relaxed mt-3 ${t.textSecondary}`}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'juros' && (
        <div className={`rounded-3xl border p-6 sm:p-9 space-y-8 ${t.card}`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                Aporte inicial (R$)
              </label>
              <input
                type="number"
                min="0"
                step="100"
                value={initialAmount}
                onChange={(e) => setInitialAmount(Math.max(0, Number(e.target.value) || 0))}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm mm-mono focus:outline-none focus:ring-2 ${t.input}`}
              />
            </div>
            <div>
              <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                Aporte mensal (R$)
              </label>
              <input
                type="number"
                min="0"
                step="50"
                value={monthlyDeposit}
                onChange={(e) => setMonthlyDeposit(Math.max(0, Number(e.target.value) || 0))}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm mm-mono focus:outline-none focus:ring-2 ${t.input}`}
              />
            </div>
            <div>
              <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                Taxa anual (% a.a.)
              </label>
              <input
                type="number"
                min="1"
                max="30"
                step="0.5"
                value={annualRate}
                onChange={(e) => setAnnualRate(Math.max(0.1, Number(e.target.value) || 1))}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm mm-mono focus:outline-none focus:ring-2 ${t.input}`}
              />
            </div>
            <div>
              <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                Prazo (meses)
              </label>
              <input
                type="number"
                min="3"
                max="240"
                step="1"
                value={months}
                onChange={(e) =>
                  setMonths(Math.min(240, Math.max(3, Number(e.target.value) || 12)))
                }
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm mm-mono focus:outline-none focus:ring-2 ${t.input}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className={`p-5 rounded-2xl border ${t.cardSubtle}`}>
              <span className={`text-xs block ${t.textSecondary}`}>Montante Final</span>
              <span className="text-2xl font-semibold text-emerald-500 mm-mono mt-1 block">
                {formatBRL(compoundData.finalAmount)}
              </span>
            </div>
            <div className={`p-5 rounded-2xl border ${t.cardSubtle}`}>
              <span className={`text-xs block ${t.textSecondary}`}>Total Aportado</span>
              <span className={`text-2xl font-semibold mm-mono mt-1 block ${t.textPrimary}`}>
                {formatBRL(compoundData.totalInvested)}
              </span>
            </div>
            <div className={`p-5 rounded-2xl border ${t.cardSubtle}`}>
              <span className={`text-xs block ${t.textSecondary}`}>Juros Acumulados</span>
              <span className="text-2xl font-semibold text-emerald-500 mm-mono mt-1 block">
                + {formatBRL(compoundData.totalInterest)}
              </span>
            </div>
          </div>

          <div className={`rounded-2xl border p-5 ${t.cardSubtle}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs">
              <span className={`font-medium ${t.textPrimary}`}>
                Evolução em {months} meses ({(months / 12).toFixed(1)} anos)
              </span>
              <div className="flex items-center gap-4">
                <span className={`inline-flex items-center gap-1.5 ${t.textSecondary}`}>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Montante total
                </span>
                <span className={`inline-flex items-center gap-1.5 ${t.textSecondary}`}>
                  <span className="w-2.5 h-0.5 bg-stone-400" />
                  Aportado
                </span>
              </div>
            </div>

            <svg
              viewBox={`0 0 ${chartPaths.w} ${chartPaths.h}`}
              className="w-full h-44 overflow-visible"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="mmGrowthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              <path d={chartPaths.areaPath} fill="url(#mmGrowthGrad)" />
              <path
                d={chartPaths.investedLine}
                fill="none"
                stroke={isDark ? '#64746C' : '#A8A29E'}
                strokeWidth="2"
                strokeDasharray="5 5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={chartPaths.balanceLine}
                fill="none"
                stroke="#10B981"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>
      )}

      {subTab === 'aulas' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <span className={`text-xs font-medium ${t.textSecondary}`}>
              Progresso da trilha jovem
            </span>
            <span className={`text-xs font-semibold mm-mono ${t.textPrimary}`}>
              {completedCount}/{lessons.length} concluídas
            </span>
          </div>

          {lessons.map((lesson) => {
            const expanded = openLessonId === lesson.id;
            return (
              <div key={lesson.id} className={`rounded-3xl border p-6 transition ${t.card}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={lesson.completed}
                      onChange={() => onToggleLesson(lesson.id)}
                      className="mt-1 w-4 h-4 accent-emerald-600 rounded cursor-pointer shrink-0"
                    />
                    <div
                      onClick={() => setOpenLessonId(expanded ? null : lesson.id)}
                      className="cursor-pointer min-w-0"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`text-base font-semibold ${
                            lesson.completed ? `line-through ${t.textMuted}` : t.textPrimary
                          }`}
                        >
                          {lesson.title}
                        </h3>
                        <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500">
                          {lesson.tag}
                        </span>
                      </div>
                      <span className={`inline-flex items-center gap-1 text-xs mt-1 ${t.textMuted}`}>
                        <Clock className="w-3 h-3" />
                        {lesson.duration} de leitura
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenLessonId(expanded ? null : lesson.id)}
                    className={`p-2 rounded-xl cursor-pointer transition ${t.hoverRow} ${t.textSecondary}`}
                    aria-label="Expandir aula"
                  >
                    {expanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {expanded && (
                  <div className={`mt-4 pt-4 border-t pl-7 space-y-3 ${t.border}`}>
                    <p className={`text-sm leading-relaxed ${t.textSecondary}`}>
                      {lesson.summary}
                    </p>
                    <div className={`p-3.5 rounded-xl border text-xs ${t.cardSubtle}`}>
                      <strong className="text-emerald-500">Passo prático: </strong>
                      <span>{lesson.actionTip}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 11. ABA F — CONFIGURAÇÕES
// ============================================================================

function ConfiguracoesView({
  isDark,
  setThemeMode,
  user,
  onUpdateProfile,
  onRevokeBank,
  onOpenSync,
}) {
  const t = getTokens(isDark);
  const [name, setName] = useState(user.name);
  const [salary, setSalary] = useState(String(user.salary || 4200));
  const [saved, setSaved] = useState(false);

  const connectedBanks = useMemo(
    () => BANKS_CATALOG.filter((b) => (user.connectedBanks || []).includes(b.id)),
    [user.connectedBanks]
  );

  const handleSave = (e) => {
    e.preventDefault();
    const parsed = parseCurrencyInput(salary);
    onUpdateProfile({
      name: name.trim() || user.name,
      salary: Number.isFinite(parsed) && parsed > 0 ? parsed : user.salary,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2800);
  };

  return (
    <div className="space-y-7 max-w-3xl mx-auto">
      <div>
        <h1 className={`text-2xl font-semibold tracking-tight ${t.textPrimary}`}>Configurações</h1>
        <p className={`text-sm mt-0.5 ${t.textSecondary}`}>
          Aparência global, dados financeiros e gestão de consentimentos Open Finance.
        </p>
      </div>

      {/* 1. Aparência */}
      <section className={`rounded-3xl border p-6 sm:p-7 space-y-5 ${t.card}`}>
        <div>
          <h2 className={`text-base font-semibold ${t.textPrimary}`}>Aparência</h2>
          <p className={`text-xs mt-0.5 ${t.textSecondary}`}>
            Aplicada imediatamente em todas as telas, incluindo Login e Open Finance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setThemeMode('light')}
            className={`p-5 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col gap-4 ${
              !isDark
                ? 'border-emerald-500 bg-emerald-50/40'
                : 'border-emerald-950/90 bg-[#0D1310] hover:border-emerald-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Sun className="w-4 h-4" />
              </span>
              {!isDark && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
            </div>

            <div className="w-full rounded-xl bg-[#F4F5F2] p-3 border border-stone-200 space-y-2">
              <div className="h-2 w-14 rounded-full bg-[#0B1F16]" />
              <div className="h-7 rounded-lg bg-white border border-stone-200 flex items-center px-2 gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="h-1.5 w-16 rounded-full bg-stone-300" />
              </div>
            </div>

            <div>
              <div className={`text-sm font-semibold ${t.textPrimary}`}>Modo Claro</div>
              <div className={`text-xs mt-0.5 ${t.textSecondary}`}>
                Alabastro quente (#F4F5F2) com cards brancos nítidos.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setThemeMode('dark')}
            className={`p-5 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col gap-4 ${
              isDark
                ? 'border-[#34D399] bg-emerald-500/10'
                : 'border-stone-200 bg-[#F8F9F6] hover:border-stone-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="w-9 h-9 rounded-xl bg-[#16251E] text-[#34D399] flex items-center justify-center">
                <Moon className="w-4 h-4" />
              </span>
              {isDark && <CheckCircle2 className="w-5 h-5 text-[#34D399]" />}
            </div>

            <div className="w-full rounded-xl bg-[#090D0B] p-3 border border-emerald-950 space-y-2">
              <div className="h-2 w-14 rounded-full bg-[#34D399]" />
              <div className="h-7 rounded-lg bg-[#111714] border border-emerald-950 flex items-center px-2 gap-2">
                <span className="w-3 h-3 rounded-full bg-[#34D399]" />
                <span className="h-1.5 w-16 rounded-full bg-emerald-900" />
              </div>
            </div>

            <div>
              <div className={`text-sm font-semibold ${t.textPrimary}`}>Modo Escuro</div>
              <div className={`text-xs mt-0.5 ${t.textSecondary}`}>
                Obsidiana-floresta (#090D0B) com acentos esmeralda.
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 2. Perfil Financeiro */}
      <form onSubmit={handleSave} className={`rounded-3xl border p-6 sm:p-7 space-y-5 ${t.card}`}>
        <div>
          <h2 className={`text-base font-semibold ${t.textPrimary}`}>Perfil Financeiro</h2>
          <p className={`text-xs mt-0.5 ${t.textSecondary}`}>
            Reflete automaticamente na Visão Geral, no titular da Família e na aba Estudos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
              Nome de exibição
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
            />
          </div>
          {user.role !== 'admin' && (
            <div>
              <label className={`block text-xs font-medium mb-1.5 ${t.textSecondary}`}>
                Salário mensal (R$)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm mm-mono focus:outline-none focus:ring-2 transition ${t.input}`}
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-1">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500">
              <CheckCircle2 className="w-4 h-4" />
              Perfil atualizado!
            </span>
          ) : (
            <span />
          )}
          <button
            type="submit"
            className={`px-5 py-2.5 rounded-xl text-sm cursor-pointer transition ${t.btnPrimary}`}
          >
            Salvar alterações
          </button>
        </div>
      </form>

      {/* 3. Conexões Open Finance */}
      {user.role !== 'admin' && (
        <section className={`rounded-3xl border p-6 sm:p-7 space-y-5 ${t.card}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className={`text-base font-semibold ${t.textPrimary}`}>
                Conexões Open Finance
              </h2>
              <p className={`text-xs mt-0.5 ${t.textSecondary}`}>
                Revogue consentimentos ou autorize novas instituições a qualquer momento.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenSync}
              className={`px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer transition ${t.btnEmerald}`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Conectar Novo Banco</span>
            </button>
          </div>

          {connectedBanks.length === 0 ? (
            <div
              className={`p-6 rounded-2xl border border-dashed text-center text-xs ${t.cardSubtle}`}
            >
              Nenhuma conta bancária conectada ainda.
            </div>
          ) : (
            <div className="space-y-2.5">
              {connectedBanks.map((bank) => (
                <div
                  key={bank.id}
                  className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${t.cardSubtle}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-9 h-9 rounded-xl text-white font-bold text-xs flex items-center justify-center shrink-0"
                      style={{ backgroundColor: bank.color }}
                    >
                      {bank.shortName}
                    </div>
                    <div className="min-w-0">
                      <div className={`text-sm font-semibold ${t.textPrimary}`}>{bank.name}</div>
                      <div className={`text-xs mm-mono ${t.textMuted}`}>
                        {bank.maskedAccount} • {formatBRL(bank.balance)}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRevokeBank(bank.id)}
                    className={`self-start sm:self-auto px-3 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition ${
                      isDark
                        ? 'border-red-500/30 text-red-400 hover:bg-red-500/10'
                        : 'border-red-200 text-red-600 hover:bg-red-50'
                    }`}
                  >
                    <Unlink className="w-3.5 h-3.5" />
                    <span>Revogar</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

// ============================================================================
// 12. WORKSPACE ADMIN — TORRE ADMIN
// ============================================================================

function AdminDashboardView({ isDark, users, allDebts, logs }) {
  const t = getTokens(isDark);

  const totalConnections = useMemo(
    () => users.reduce((s, u) => s + (u.connectedBanks?.length || 0), 0),
    [users]
  );
  const volumeSobGestao = useMemo(
    () => users.reduce((s, u) => s + getBankBalanceTotal(u.connectedBanks), 0),
    [users]
  );
  const dividasEmAberto = useMemo(
    () => allDebts.filter((d) => d.status !== 'pago').length,
    [allDebts]
  );

  const kpis = [
    { label: 'Usuários Ativos', value: String(users.length), icon: Users },
    { label: 'Conexões Open Finance', value: String(totalConnections), icon: Building2 },
    { label: 'Volume sob Gestão', value: formatBRL(volumeSobGestao), icon: Database },
    { label: 'Dívidas em Aberto', value: String(dividasEmAberto), icon: Activity },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className={`text-2xl font-semibold tracking-tight ${t.textPrimary}`}>Torre Admin</h1>
          <p className={`text-sm mt-0.5 ${t.textSecondary}`}>
            Governança de usuários, saldos consolidados e auditoria Open Finance.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          API MVC Online
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpis.map((kpi) => {
          const IconComp = kpi.icon;
          return (
            <div key={kpi.label} className={`rounded-3xl border p-6 ${t.card}`}>
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs font-medium ${t.textSecondary}`}>{kpi.label}</span>
                <IconComp className="w-4 h-4 text-emerald-500" />
              </div>
              <div className={`text-2xl font-semibold tracking-tight mm-mono ${t.textPrimary}`}>
                {kpi.value}
              </div>
            </div>
          );
        })}
      </div>

      <div className={`rounded-3xl border overflow-hidden ${t.card}`}>
        <div className={`px-6 py-5 border-b flex items-center justify-between ${t.border}`}>
          <h2 className={`text-base font-semibold ${t.textPrimary}`}>Base de Usuários</h2>
          <span className={`text-xs mm-mono ${t.textMuted}`}>{users.length} contas</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr
                className={`border-b text-[11px] font-semibold uppercase tracking-[0.12em] ${t.border} ${t.textMuted}`}
              >
                <th className="py-3.5 px-6">Nome</th>
                <th className="py-3.5 px-6">E-mail</th>
                <th className="py-3.5 px-6">Perfil</th>
                <th className="py-3.5 px-6">Open Finance</th>
                <th className="py-3.5 px-6 text-right">Saldo Consolidado</th>
              </tr>
            </thead>
            <tbody className={`divide-y text-sm ${t.divide}`}>
              {users.map((u) => {
                const bankCount = u.connectedBanks?.length || 0;
                const bal = getBankBalanceTotal(u.connectedBanks);
                return (
                  <tr key={u.id} className={`transition ${t.hoverRow}`}>
                    <td className={`py-4 px-6 font-medium whitespace-nowrap ${t.textPrimary}`}>
                      {u.name}
                    </td>
                    <td className={`py-4 px-6 whitespace-nowrap ${t.textSecondary}`}>{u.email}</td>
                    <td className="py-4 px-6 whitespace-nowrap">
                      <span
                        className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                          u.role === 'admin'
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : isDark
                            ? 'bg-emerald-950/70 text-[#94A39B]'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {u.role === 'admin' ? 'Admin' : 'Usuário'}
                      </span>
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap text-xs">
                      {bankCount > 0 ? (
                        <span className="text-emerald-500 font-medium">
                          Conectado ({bankCount})
                        </span>
                      ) : (
                        <span className={t.textMuted}>Pendente</span>
                      )}
                    </td>
                    <td
                      className={`py-4 px-6 text-right font-semibold mm-mono whitespace-nowrap ${t.textPrimary}`}
                    >
                      {formatBRL(bal)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`rounded-3xl border p-6 sm:p-7 ${t.card}`}>
        <div className="flex items-center justify-between mb-5">
          <h2 className={`text-base font-semibold ${t.textPrimary}`}>
            Logs de Consentimento Open Finance
          </h2>
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
        </div>

        <div className="space-y-2.5">
          {logs.map((log) => (
            <div
              key={log.id}
              className={`px-4 py-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${t.cardSubtle}`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`w-2 h-2 rounded-full mt-1 shrink-0 ${
                    log.status === 'success'
                      ? 'bg-emerald-500'
                      : log.status === 'revoked'
                      ? 'bg-red-500'
                      : 'bg-amber-500'
                  }`}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`mm-mono font-semibold ${t.textPrimary}`}>{log.action}</span>
                    <span className={t.textMuted}>• {log.userEmail}</span>
                  </div>
                  <p className={`mt-0.5 ${t.textSecondary}`}>{log.details}</p>
                </div>
              </div>
              <span className={`text-[11px] mm-mono shrink-0 ${t.textMuted}`}>{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 12.5. ASSISTENTE FINANCEIRO IA (CHAT COMPLETO + WIDGET FLUTUANTE COM GEMINI)
// ============================================================================

const CHAT_QUICK_PROMPTS = [
  'Analise meu Semáforo Financeiro agora',
  'Onde posso cortar gastos este mês?',
  'Monte um plano para minhas contas do Kanban',
  'Quanto devo separar para reserva de emergência?',
];

const INITIAL_CHAT_MESSAGES = [
  {
    id: 'ai-welcome',
    role: 'assistant',
    text: 'Olá! Sou o **MoneyMind IA**, seu assistente financeiro pessoal. Consigo acompanhar em tempo real seu Saldo Livre, contas do Kanban, gastos em espécie e orçamento familiar.\n\nComo posso ajudar você hoje?',
    time: 'Agora',
  },
];

/**
 * Renderiza quebras de linha e trechos em **negrito** de forma segura em React.
 */
function FormattedChatText({ text }) {
  const lines = String(text || '').split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, lineIdx) => {
        if (!line.trim()) return <div key={lineIdx} className="h-1" />;
        const parts = line.split(/(\*\*.*?\*\*)/g);
        return (
          <p key={lineIdx} className="leading-relaxed">
            {parts.map((part, partIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={partIdx} className="font-semibold">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <React.Fragment key={partIdx}>{part}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
}

/**
 * Resposta local de contingência caso a API esteja indisponível.
 */
function buildLocalFallbackReply(userText, ctx) {
  const lower = userText.toLowerCase();
  if (lower.includes('cort') || lower.includes('econom') || lower.includes('gast')) {
    const topCortaveis = ctx.cortaveis
      .map((c) => `• **${c.title}** (${c.category}): ${formatBRL(c.amount)}`)
      .join('\n');
    return `Olhando seu extrato Open Finance, encontrei **${formatBRL(
      ctx.economiaCortaveis
    )}** em itens cortáveis:\n\n${topCortaveis}\n\nSe reduzir metade desses itens, seu Saldo Livre Real sobe para **${formatBRL(
      ctx.saldoLivre + ctx.economiaCortaveis / 2
    )}**.`;
  }

  if (lower.includes('kanban') || lower.includes('dívida') || lower.includes('divida') || lower.includes('conta')) {
    if (ctx.openDebts.length === 0) {
      return 'Excelente notícia! Você não tem contas pendentes no Kanban no momento. Esse é um ótimo momento para reforçar sua reserva de emergência.';
    }
    const list = ctx.openDebts
      .slice(0, 4)
      .map((d) => `• **${d.title}** — ${formatBRL(d.amount)} (${d.status.replace('_', ' ')})`)
      .join('\n');
    return `Você possui **${ctx.openDebts.length} conta(s) em aberto** somando **${formatBRL(
      ctx.comprometido
    )}**:\n\n${list}\n\nPriorize primeiro qualquer item em **Atrasado** e **Fazer Extra** para melhorar seu Semáforo Financeiro.`;
  }

  if (lower.includes('reserva') || lower.includes('invest') || lower.includes('poupar')) {
    const meta20 = (ctx.salary || 4200) * 0.2;
    return `Pela regra **50 / 30 / 20**, com sua renda base de **${formatBRL(
      ctx.salary
    )}**, o ideal é separar **${formatBRL(
      meta20
    )}/mês** para reserva de emergência em liquidez diária (Tesouro Selic ou CDB 100% CDI) até completar 6 meses do seu custo de vida.`;
  }

  return `Seu Semáforo Financeiro está em **${ctx.semaforo.label}**.\n\n• **Saldo Open Finance:** ${formatBRL(
    ctx.saldoTotal
  )}\n• **Comprometido no Kanban:** ${formatBRL(ctx.comprometido)}\n• **Dinheiro Físico:** ${formatBRL(
    ctx.totalFisico
  )}\n• **Saldo Livre Real:** ${formatBRL(ctx.saldoLivre)}\n\n${ctx.semaforo.reason}`;
}

/**
 * Chamada à API do Gemini (gemini-3-flash-preview) com exponential backoff.
 */
async function askMoneyMindAssistant(history, userMessage, ctx) {
  const apiKey = '';
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const systemPrompt = `Você é o MoneyMind IA, um consultor financeiro pessoal amigável, calmo, direto e didático em português do Brasil.
Responda de forma concisa (máximo 2 a 3 parágrafos curtos ou lista objetiva com bullet points), usando **negrito** nos números mais importantes.
Nunca invente dados bancários além do contexto real do usuário abaixo:
- Nome: ${ctx.userName}
- Salário mensal base: ${formatBRL(ctx.salary)}
- Bancos conectados (${ctx.connectedBankNames.length}): ${ctx.connectedBankNames.join(', ') || 'Nenhum conectado ainda'}
- Saldo Total Open Finance: ${formatBRL(ctx.saldoTotal)}
- Total Comprometido no Kanban: ${formatBRL(ctx.comprometido)} (${ctx.openDebts.length} contas pendentes)
- Contas abertas no Kanban: ${
    ctx.openDebts.map((d) => `${d.title} (${formatBRL(d.amount)}, status: ${d.status})`).join('; ') ||
    'Nenhuma'
  }
- Gastos em Dinheiro Físico no mês: ${formatBRL(ctx.totalFisico)}
- Saldo Livre Real: ${formatBRL(ctx.saldoLivre)}
- Semáforo Financeiro: ${ctx.semaforo.label} (${ctx.semaforo.reason})
- Gastos cortáveis identificados: ${formatBRL(ctx.economiaCortaveis)} (${ctx.cortaveis
    .map((c) => `${c.title}: ${formatBRL(c.amount)}`)
    .join(', ')})
- Gasto total do grupo familiar: ${formatBRL(ctx.familyTotal)} (${ctx.familyCount} membros)`;

  const recentContents = history.slice(-8).map((msg) => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.text }],
  }));
  recentContents.push({ role: 'user', parts: [{ text: userMessage }] });

  const payload = {
    contents: recentContents,
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const result = await response.json();
        const reply = result?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply && reply.trim()) {
          return reply.trim();
        }
      }

      if (attempt < delays.length) {
        await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
      }
    } catch {
      if (attempt < delays.length) {
        await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
      }
    }
  }

  return buildLocalFallbackReply(userMessage, ctx);
}

/**
 * Corpo reutilizável da conversa (usado na aba dedicada e no widget flutuante).
 */
function ChatConversationPanel({
  isDark,
  messages,
  isLoading,
  onSend,
  onClear,
  compact = false,
}) {
  const t = getTokens(isDark);
  const [draft, setDraft] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned || isLoading) return;
    setDraft('');
    onSend(cleaned);
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Mensagens */}
      <div
        className={`flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-3.5 ${
          isDark ? 'bg-[#0A0F0D]' : 'bg-[#F8F9F6]/70'
        }`}
      >
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div key={msg.id} className={`flex items-end gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
              {!isUser && (
                <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#059669] to-[#064E3B] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-[13px] ${
                  isUser
                    ? 'bg-[#059669] text-white rounded-br-sm'
                    : isDark
                    ? 'bg-[#141D18] border border-emerald-950 text-[#E8EEEA] rounded-bl-sm'
                    : 'bg-white border border-stone-200/90 text-[#0B1F16] rounded-bl-sm shadow-xs'
                }`}
              >
                <FormattedChatText text={msg.text} />
                <span
                  className={`block text-[10px] text-right mt-1.5 ${
                    isUser ? 'text-emerald-100/75' : t.textMuted
                  }`}
                >
                  {msg.time}
                </span>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-end gap-2.5 justify-start">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#059669] to-[#064E3B] text-white flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <div
              className={`rounded-2xl rounded-bl-sm px-4 py-3 border flex items-center gap-1.5 ${
                isDark ? 'bg-[#141D18] border-emerald-950' : 'bg-white border-stone-200/90'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" />
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce"
                style={{ animationDelay: '150ms' }}
              />
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce"
                style={{ animationDelay: '300ms' }}
              />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Sugestões rápidas */}
      <div className={`px-4 py-2.5 border-t flex items-center gap-1.5 overflow-x-auto ${t.border}`}>
        {(compact ? CHAT_QUICK_PROMPTS.slice(0, 2) : CHAT_QUICK_PROMPTS).map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isLoading}
            onClick={() => onSend(prompt)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-medium border transition cursor-pointer disabled:opacity-50 ${t.cardSubtle} ${t.hoverRow}`}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Formulário de envio */}
      <form onSubmit={handleSubmit} className={`p-3 sm:p-4 border-t flex items-center gap-2 ${t.border}`}>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          disabled={isLoading}
          placeholder="Pergunte sobre seu saldo, dívidas ou cortes..."
          className={`flex-1 px-4 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 transition ${t.input}`}
        />
        {!compact && messages.length > 1 && (
          <button
            type="button"
            onClick={onClear}
            title="Reiniciar conversa"
            className={`p-2.5 rounded-xl border transition cursor-pointer ${t.btnSecondary}`}
            aria-label="Reiniciar conversa"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          disabled={isLoading || !draft.trim()}
          className={`p-2.5 px-4 rounded-xl text-xs sm:text-sm inline-flex items-center gap-1.5 transition cursor-pointer disabled:opacity-45 ${t.btnEmerald}`}
          aria-label="Enviar mensagem"
        >
          <Send className="w-4 h-4" />
          {!compact && <span className="hidden sm:inline">Enviar</span>}
        </button>
      </form>
    </div>
  );
}

/**
 * Aba dedicada: Assistente IA (Chat Financeiro Completo)
 */
function ChatView({ isDark, messages, isLoading, financialContext, onSend, onClear }) {
  const t = getTokens(isDark);
  const { semaforo, saldoLivre, saldoTotal, comprometido, economiaCortaveis } = financialContext;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-500 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Inteligência Financeira</span>
          </div>
          <h1 className={`text-2xl font-semibold tracking-tight ${t.textPrimary}`}>
            Chat MoneyMind IA
          </h1>
          <p className={`text-sm mt-0.5 ${t.textSecondary}`}>
            Converse com seu assistente conectado ao seu Saldo Livre, Kanban e extrato em tempo real.
          </p>
        </div>

        <span
          className={`self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium ${
            isDark ? semaforo.pillDark : semaforo.pillLight
          }`}
        >
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: semaforo.dotColor }} />
          Semáforo: {semaforo.label}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Janela Principal de Chat */}
        <div
          className={`lg:col-span-8 rounded-3xl border overflow-hidden flex flex-col h-[560px] ${t.card}`}
        >
          <div className={`px-5 py-4 border-b flex items-center justify-between ${t.border}`}>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#059669] to-[#064E3B] text-white flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className={`text-sm font-semibold ${t.textPrimary}`}>MoneyMind IA</div>
                <div className="text-[11px] text-emerald-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Conectado aos seus dados em tempo real
                </div>
              </div>
            </div>
            <span className={`text-[11px] mm-mono ${t.textMuted}`}>Gemini 3 Flash</span>
          </div>

          <ChatConversationPanel
            isDark={isDark}
            messages={messages}
            isLoading={isLoading}
            onSend={onSend}
            onClear={onClear}
          />
        </div>

        {/* Painel Lateral de Contexto Ativo */}
        <aside className={`lg:col-span-4 rounded-3xl border p-6 flex flex-col justify-between gap-6 ${t.card}`}>
          <div className="space-y-5">
            <div>
              <h2 className={`text-sm font-semibold ${t.textPrimary}`}>Contexto lido pela IA</h2>
              <p className={`text-xs mt-1 ${t.textSecondary}`}>
                Cada resposta considera seus números reais atualizados no aplicativo.
              </p>
            </div>

            <div className={`rounded-2xl border p-4 space-y-3 text-xs ${t.cardSubtle}`}>
              <div className="flex justify-between">
                <span className={t.textSecondary}>Saldo Open Finance</span>
                <span className={`font-semibold mm-mono ${t.textPrimary}`}>
                  {formatBRL(saldoTotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={t.textSecondary}>Comprometido (Kanban)</span>
                <span className="font-semibold mm-mono text-amber-500">
                  {formatBRL(comprometido)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={t.textSecondary}>Itens Cortáveis</span>
                <span className="font-semibold mm-mono text-emerald-500">
                  {formatBRL(economiaCortaveis)}
                </span>
              </div>
              <div className={`pt-2.5 border-t flex justify-between text-sm ${t.border}`}>
                <span className={`font-semibold ${t.textPrimary}`}>Saldo Livre Real</span>
                <span
                  className={`font-bold mm-mono ${
                    saldoLivre < 0 ? 'text-red-500' : 'text-emerald-500'
                  }`}
                >
                  {formatBRL(saldoLivre)}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-2xl border text-xs leading-relaxed ${
              isDark
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200'
                : 'bg-emerald-50/70 border-emerald-200/70 text-emerald-950'
            }`}
          >
            <strong className="font-semibold block mb-1">Dica rápida</strong>
            Experimente mover uma conta no Kanban ou lançar um gasto em Dinheiro Físico e volte aqui
            para pedir um novo diagnóstico.
          </div>
        </aside>
      </div>
    </div>
  );
}

/**
 * Widget flutuante de Chat acessível em qualquer outra aba.
 */
function FloatingChatWidget({
  isDark,
  open,
  onToggle,
  onExpandFull,
  messages,
  isLoading,
  onSend,
  onClear,
}) {
  const t = getTokens(isDark);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {open && (
        <div
          className={`mb-3 w-[340px] sm:w-[380px] max-w-[calc(100vw-2.5rem)] h-[470px] rounded-3xl border shadow-2xl overflow-hidden flex flex-col ${t.card}`}
        >
          <div className="px-4 py-3.5 bg-gradient-to-r from-[#072318] to-[#0D3B28] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-400/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-emerald-300" />
              </div>
              <div>
                <div className="text-xs font-semibold">Chat MoneyMind IA</div>
                <div className="text-[10px] text-emerald-200/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Online agora
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onExpandFull}
                title="Abrir em tela cheia"
                className="p-1.5 rounded-lg hover:bg-white/10 text-emerald-100 transition cursor-pointer"
                aria-label="Abrir chat em tela cheia"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onToggle}
                className="p-1.5 rounded-lg hover:bg-white/10 text-emerald-100 transition cursor-pointer"
                aria-label="Fechar chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <ChatConversationPanel
            isDark={isDark}
            messages={messages}
            isLoading={isLoading}
            onSend={onSend}
            onClear={onClear}
            compact
          />
        </div>
      )}

      <button
        type="button"
        onClick={onToggle}
        className="h-12 px-4 rounded-full bg-gradient-to-r from-[#059669] to-[#047857] hover:from-[#10B981] hover:to-[#059669] text-white shadow-lg shadow-emerald-950/30 border border-emerald-300/25 flex items-center gap-2.5 text-xs font-semibold transition-transform active:scale-95 cursor-pointer"
        aria-label="Abrir Chat MoneyMind IA"
      >
        {open ? <X className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />}
        <span>{open ? 'Fechar Chat' : 'Chat IA'}</span>
      </button>
    </div>
  );
}

// ============================================================================
// 13. COMPONENTE PRINCIPAL — SHELL & ORQUESTRAÇÃO DE ESTADO
// ============================================================================

export default function App() {
  const [themeMode, setThemeMode] = useState('light');
  const isDark = themeMode === 'dark';
  const t = getTokens(isDark);

  const [users, setUsers] = useState(INITIAL_USERS);
  const [debts, setDebts] = useState(INITIAL_DEBTS);
  const [cashExpenses, setCashExpenses] = useState(INITIAL_CASH_EXPENSES);
  const [transactions] = useState(INITIAL_TRANSACTIONS);
  const [familyMembers, setFamilyMembers] = useState(() => createInitialFamily('Lucas'));
  const [lessons, setLessons] = useState(INITIAL_LESSONS);
  const [adminLogs, setAdminLogs] = useState(INITIAL_ADMIN_LOGS);

  const [currentUserId, setCurrentUserId] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [openFinanceOpen, setOpenFinanceOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState(INITIAL_CHAT_MESSAGES);
  const [chatLoading, setChatLoading] = useState(false);
  const [floatingChatOpen, setFloatingChatOpen] = useState(false);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) || null,
    [users, currentUserId]
  );

  const userDebts = useMemo(
    () => debts.filter((d) => d.userId === currentUserId),
    [debts, currentUserId]
  );

  const userCashExpenses = useMemo(
    () => cashExpenses.filter((c) => c.userId === currentUserId),
    [cashExpenses, currentUserId]
  );

  const financialContext = useMemo(() => {
    const connectedIds = currentUser?.connectedBanks || [];
    const connectedBanks = BANKS_CATALOG.filter((b) => connectedIds.includes(b.id));
    const saldoTotal = connectedBanks.reduce((sum, b) => sum + b.balance, 0);
    const openDebts = userDebts.filter((d) => d.status !== 'pago');
    const comprometido = openDebts.reduce((sum, d) => sum + d.amount, 0);
    const totalFisico = userCashExpenses.reduce((sum, c) => sum + c.amount, 0);
    const saldoLivre = saldoTotal - comprometido - totalFisico;
    const semaforo = computeSemaforo({
      saldoTotal,
      saldoLivre,
      userDebts,
      connectedCount: connectedBanks.length,
    });
    const cortaveis = transactions.filter((tx) => tx.cortavel);
    const economiaCortaveis = cortaveis.reduce((sum, c) => sum + c.amount, 0);
    const familyTotal = familyMembers.reduce((sum, m) => sum + m.monthlySpend, 0);

    return {
      userName: currentUser?.name || 'Usuário',
      salary: currentUser?.salary || 4200,
      connectedBankNames: connectedBanks.map((b) => b.name),
      saldoTotal,
      openDebts,
      comprometido,
      totalFisico,
      saldoLivre,
      semaforo,
      cortaveis,
      economiaCortaveis,
      familyTotal,
      familyCount: familyMembers.length,
    };
  }, [currentUser, userDebts, userCashExpenses, transactions, familyMembers]);

  const handleSendChatMessage = async (text) => {
    const clean = text.trim();
    if (!clean || chatLoading) return;
    const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const userMsg = { id: `chat-u-${Date.now()}`, role: 'user', text: clean, time: now };
    const nextHistory = [...chatMessages, userMsg];
    setChatMessages(nextHistory);
    setChatLoading(true);

    const replyText = await askMoneyMindAssistant(chatMessages, clean, financialContext);
    const replyTime = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setChatMessages((prev) => [
      ...prev,
      { id: `chat-a-${Date.now()}`, role: 'assistant', text: replyText, time: replyTime },
    ]);
    setChatLoading(false);
  };

  const handleClearChat = () => {
    setChatMessages(INITIAL_CHAT_MESSAGES);
  };

  const toggleTheme = () => setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));

  const addAuditLog = (userEmail, action, details, status = 'success') => {
    const timeNow = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setAdminLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: `Hoje, ${timeNow}`,
        userEmail,
        action,
        details,
        status,
      },
      ...prev,
    ]);
  };

  const handleLogin = (email, password) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!found || found.passwordHash !== password) {
      return {
        ok: false,
        message: 'Credenciais inválidas. Utilize os botões de acesso demo abaixo.',
      };
    }
    setCurrentUserId(found.id);
    setMobileDrawerOpen(false);
    setFamilyMembers((prev) =>
      prev.map((m) => (m.isSelf ? { ...m, name: `${found.name.split(' ')[0]} (Você)` } : m))
    );

    if (found.role === 'admin') {
      setActiveTab('admin');
      setOpenFinanceOpen(false);
    } else {
      setActiveTab('dashboard');
      if (!found.hasSyncedOnce && found.connectedBanks.length === 0) {
        setOpenFinanceOpen(true);
      }
    }
    return { ok: true };
  };

  const handleRegister = (name, email, password, salary) => {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: 'Este e-mail já está cadastrado.' };
    }
    const newId = `u-${Date.now()}`;
    const newUser = {
      id: newId,
      name,
      email,
      passwordHash: password,
      role: 'user',
      salary,
      hasSyncedOnce: false,
      connectedBanks: [],
    };
    setUsers((prev) => [newUser, ...prev]);
    setDebts((prev) => [...createSeedDebtsForUser(newId), ...prev]);
    setFamilyMembers(createInitialFamily(name.split(' ')[0]));
    setCurrentUserId(newId);
    setActiveTab('dashboard');
    setOpenFinanceOpen(true);
    addAuditLog(email, 'USER_REGISTERED', `Nova conta criada para ${name}.`, 'pending');
    return { ok: true };
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setOpenFinanceOpen(false);
    setMobileDrawerOpen(false);
    setFloatingChatOpen(false);
  };

  const handleOpenFinanceComplete = (newBankIds) => {
    if (!currentUser) return;
    const merged = Array.from(new Set([...(currentUser.connectedBanks || []), ...newBankIds]));
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id ? { ...u, connectedBanks: merged, hasSyncedOnce: true } : u
      )
    );
    if (newBankIds.length > 0) {
      const bankNames = BANKS_CATALOG.filter((b) => newBankIds.includes(b.id))
        .map((b) => b.name)
        .join(', ');
      addAuditLog(
        currentUser.email,
        'CONSENT_GRANTED',
        `Autorizou Open Finance Brasil (12m) em: ${bankNames}.`,
        'success'
      );
    }
    setOpenFinanceOpen(false);
    setActiveTab('dashboard');
  };

  const handleRevokeBank = (bankId) => {
    if (!currentUser) return;
    const bank = BANKS_CATALOG.find((b) => b.id === bankId);
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? { ...u, connectedBanks: u.connectedBanks.filter((id) => id !== bankId) }
          : u
      )
    );
    if (bank) {
      addAuditLog(
        currentUser.email,
        'CONSENT_REVOKED',
        `Revogou consentimento Open Finance de ${bank.name}.`,
        'revoked'
      );
    }
  };

  const handleUpdateProfile = ({ name, salary }) => {
    if (!currentUser) return;
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, name, salary } : u)));
    setFamilyMembers((prev) =>
      prev.map((m) => (m.isSelf ? { ...m, name: `${name.split(' ')[0]} (Você)` } : m))
    );
  };

  const handleAddDebt = ({ title, amount, dueDate, status }) => {
    setDebts((prev) => [
      { id: `d-${Date.now()}`, userId: currentUserId, title, amount, dueDate, status },
      ...prev,
    ]);
  };
  const handleMoveDebt = (id, status) => {
    setDebts((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
  };
  const handleDeleteDebt = (id) => {
    setDebts((prev) => prev.filter((d) => d.id !== id));
  };

  const handleAddCashExpense = ({ description, category, amount, origin }) => {
    const timeNow = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    setCashExpenses((prev) => [
      {
        id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        userId: currentUserId,
        description,
        category,
        amount,
        origin,
        createdAt: `Hoje, ${timeNow}`,
      },
      ...prev,
    ]);
  };
  const handleDeleteCashExpense = (id) => {
    setCashExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddFamilyMember = ({ name, role, monthlySpend, color }) => {
    const id = `fam-${Date.now()}`;
    setFamilyMembers((prev) => [...prev, { id, name, role, monthlySpend, color, isSelf: false }]);
    return id;
  };
  const handleDeleteFamilyMember = (id) => {
    setFamilyMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const handleToggleLesson = (id) => {
    setLessons((prev) => prev.map((l) => (l.id === id ? { ...l, completed: !l.completed } : l)));
  };

  if (!currentUser) {
    return (
      <div className="mm-app">
        <TypographyStyles />
        <AuthScreen
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      </div>
    );
  }

  const isAdmin = currentUser.role === 'admin';
  const navItems = isAdmin
    ? [
        { id: 'admin', label: 'Torre Admin', icon: Database },
        { id: 'configuracoes', label: 'Configurações', icon: Settings },
      ]
    : [
        { id: 'dashboard', label: 'Visão Geral', icon: LayoutDashboard },
        { id: 'kanban', label: 'Contas & Dívidas', icon: Kanban },
        { id: 'familia', label: 'Família', icon: Users },
        { id: 'fisico', label: 'Dinheiro Físico', icon: Banknote },
        { id: 'estudos', label: 'Estudos', icon: GraduationCap },
        { id: 'chat', label: 'Assistente IA', icon: Sparkles },
        { id: 'configuracoes', label: 'Configurações', icon: Settings },
      ];

  const activeTitle = navItems.find((i) => i.id === activeTab)?.label || 'MoneyMind';

  const renderSidebar = () => (
    <div className="flex flex-col h-full px-4 py-6">
      <div className="flex items-center gap-3 px-2 mb-9">
        <BrandMark />
        <div className="min-w-0">
          <div className={`text-sm font-semibold tracking-tight leading-none ${t.textPrimary}`}>
            MoneyMind
          </div>
          <div className={`text-[11px] mt-1 ${t.textMuted}`}>
            {isAdmin ? 'Admin Console' : 'Fintech Pessoal'}
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const IconComp = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileDrawerOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition cursor-pointer ${
                active
                  ? isDark
                    ? 'bg-emerald-500/15 text-[#34D399] font-semibold'
                    : 'bg-emerald-500/10 text-[#059669] font-semibold'
                  : `${t.textSecondary} ${t.hoverRow}`
              }`}
            >
              <IconComp className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className={`pt-4 border-t ${t.border}`}>
        <button
          type="button"
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition cursor-pointer ${t.textSecondary} hover:text-red-500`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sair da conta</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className={`mm-app min-h-screen w-full flex transition-colors duration-300 ${t.canvas}`}>
      <TypographyStyles />

      {openFinanceOpen && !isAdmin && (
        <OpenFinanceWizard
          isDark={isDark}
          onToggleTheme={toggleTheme}
          alreadyConnectedIds={currentUser.connectedBanks || []}
          canCancel={currentUser.hasSyncedOnce}
          onCancel={() => setOpenFinanceOpen(false)}
          onComplete={handleOpenFinanceComplete}
        />
      )}

      <aside className={`hidden lg:block w-60 shrink-0 border-r sticky top-0 h-screen ${t.sidebar}`}>
        {renderSidebar()}
      </aside>

      {mobileDrawerOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-sm"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className={`relative z-10 w-60 max-w-[80vw] h-full border-r shadow-xl ${t.sidebar}`}>
            {renderSidebar()}
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header
          className={`sticky top-0 z-20 backdrop-blur-md border-b px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between ${t.topbar}`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className={`lg:hidden p-2 -ml-2 rounded-xl cursor-pointer ${t.hoverRow} ${t.textPrimary}`}
              aria-label="Abrir menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className={`text-sm font-semibold tracking-tight ${t.textPrimary}`}>
              {activeTitle}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
            <button
              type="button"
              onClick={() => setActiveTab('configuracoes')}
              className={`flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full border transition cursor-pointer ${t.card} ${t.hoverRow}`}
            >
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-white text-xs font-bold flex items-center justify-center">
                {currentUser.name.charAt(0).toUpperCase()}
              </span>
              <span className={`text-xs font-medium hidden sm:inline ${t.textPrimary}`}>
                {currentUser.name.split(' ')[0]}
              </span>
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10">
          {!isAdmin && activeTab === 'dashboard' && (
            <DashboardView
              isDark={isDark}
              connectedBankIds={currentUser.connectedBanks}
              userDebts={userDebts}
              transactions={transactions}
              cashExpenses={userCashExpenses}
              onOpenSync={() => setOpenFinanceOpen(true)}
              onGoToKanban={() => setActiveTab('kanban')}
            />
          )}

          {!isAdmin && activeTab === 'kanban' && (
            <KanbanView
              isDark={isDark}
              userDebts={userDebts}
              onAddDebt={handleAddDebt}
              onMoveDebt={handleMoveDebt}
              onDeleteDebt={handleDeleteDebt}
            />
          )}

          {!isAdmin && activeTab === 'familia' && (
            <FamiliaView
              isDark={isDark}
              members={familyMembers}
              onAddMember={handleAddFamilyMember}
              onDeleteMember={handleDeleteFamilyMember}
            />
          )}

          {!isAdmin && activeTab === 'fisico' && (
            <DinheiroFisicoView
              isDark={isDark}
              cashExpenses={userCashExpenses}
              onAddCashExpense={handleAddCashExpense}
              onDeleteCashExpense={handleDeleteCashExpense}
            />
          )}

          {!isAdmin && activeTab === 'estudos' && (
            <EstudosView
              isDark={isDark}
              userSalary={currentUser.salary}
              lessons={lessons}
              onToggleLesson={handleToggleLesson}
            />
          )}

          {!isAdmin && activeTab === 'chat' && (
            <ChatView
              isDark={isDark}
              messages={chatMessages}
              isLoading={chatLoading}
              financialContext={financialContext}
              onSend={handleSendChatMessage}
              onClear={handleClearChat}
            />
          )}

          {isAdmin && activeTab === 'admin' && (
            <AdminDashboardView
              isDark={isDark}
              users={users}
              allDebts={debts}
              logs={adminLogs}
            />
          )}

          {activeTab === 'configuracoes' && (
            <ConfiguracoesView
              isDark={isDark}
              setThemeMode={setThemeMode}
              user={currentUser}
              onUpdateProfile={handleUpdateProfile}
              onRevokeBank={handleRevokeBank}
              onOpenSync={() => setOpenFinanceOpen(true)}
            />
          )}
        </main>
      </div>

      {!isAdmin && activeTab !== 'chat' && !openFinanceOpen && (
        <FloatingChatWidget
          isDark={isDark}
          open={floatingChatOpen}
          onToggle={() => setFloatingChatOpen((prev) => !prev)}
          onExpandFull={() => {
            setFloatingChatOpen(false);
            setActiveTab('chat');
          }}
          messages={chatMessages}
          isLoading={chatLoading}
          onSend={handleSendChatMessage}
          onClear={handleClearChat}
        />
      )}
    </div>
  );
}