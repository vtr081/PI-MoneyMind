import React from "react";
import {
  LayoutDashboard,
  KanbanSquare,
  Users,
  Banknote,
  GraduationCap,
  Settings,
  Building2,
  Database,
  Info,
  LogOut,
} from "lucide-react";

export default function Navbar({
  abaAtiva,
  setAbaAtiva,
  statusSemaforo,
  simuladorStatus,
  setSimuladorStatus,
  onAbrirModalSemaforo,
  onAbrirModalSql,
  onSair,
}) {
  const configBolinha = {
    verde: {
      cor: "bg-emerald-400 shadow-[0_0_16px_#34d399]",
      anel: "ring-emerald-300/40",
      texto: "Mês Livre (Com Obs.)",
    },
    amarelo: {
      cor: "bg-amber-400 shadow-[0_0_16px_#fbbf24]",
      anel: "ring-amber-300/40",
      texto: "Mês Apertado",
    },
    vermelho: {
      cor: "bg-red-500 shadow-[0_0_16px_#ef4444]",
      anel: "ring-red-300/40",
      texto: "Alerta Crítico",
    },
  };

  const atual = configBolinha[statusSemaforo];

  const abas = [
    { id: "inicio", label: "Início", icon: LayoutDashboard },
    { id: "kanban", label: "Kanban", icon: KanbanSquare },
    { id: "familia", label: "Família", icon: Users },
    { id: "fisico", label: "Dinheiro Físico", icon: Banknote },
    { id: "estudos", label: "Estudos", icon: GraduationCap },
    { id: "configuracoes", label: "Configurações", icon: Settings },
  ];

  return (
    <header className="bg-brand-900 dark:bg-brand-950 text-white shadow-lg sticky top-0 z-30 border-b border-brand-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Linha 1 (Mobile): Logo + Semáforo */}
        <div className="flex items-center justify-between w-full xl:w-auto gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden bg-brand-600 shadow-md border border-brand-500/40 shrink-0">
              <img
                src="/logo-moneymind.jpg"
                alt="Logo MoneyMind"
                className="w-full h-full object-cover scale-[1.18]"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight leading-none">
                  Money<span className="text-brand-500">Mind</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] bg-brand-800 text-emerald-200 px-2 py-0.5 rounded-full border border-brand-700">
                  <Building2 className="w-3 h-3" /> Open Finance
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-emerald-200/80 mt-0.5">
                Sua gestão em um só lugar
              </p>
            </div>
          </div>

          <button
            onClick={onAbrirModalSemaforo}
            title="Clique para ver o diagnóstico do semáforo"
            className={`xl:hidden flex items-center gap-2 bg-brand-950/90 px-3 py-1.5 rounded-full border border-brand-700 ring-2 ${atual.anel}`}
          >
            <span
              className={`w-3.5 h-3.5 rounded-full ${atual.cor} animate-pulse`}
            />
            <span className="text-xs font-bold text-white">{atual.texto}</span>
          </button>
        </div>

        {/* Navegação entre as 6 Abas */}
        <nav className="flex items-center w-full xl:w-auto bg-brand-950/70 p-1 rounded-xl border border-brand-800 gap-1 overflow-x-auto">
          {abas.map((aba) => {
            const Icon = aba.icon;
            const ativa = abaAtiva === aba.id;
            return (
              <button
                key={aba.id}
                onClick={() => setAbaAtiva(aba.id)}
                className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                  ativa
                    ? "bg-brand-600 text-white shadow"
                    : "text-emerald-100/80 hover:text-white hover:bg-brand-800/60"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{aba.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Controles Desktop + Seletor de Demo + Sair */}
        <div className="flex items-center justify-between w-full xl:w-auto gap-2">
          <button
            onClick={onAbrirModalSemaforo}
            title="Clique para ver o diagnóstico detalhado do semáforo"
            className={`hidden xl:flex items-center gap-2.5 bg-brand-950/90 hover:bg-brand-800 px-3.5 py-2 rounded-full border border-brand-700 ring-4 ${atual.anel} transition-all`}
          >
            <span
              className={`w-4 h-4 rounded-full ${atual.cor} animate-pulse`}
            />
            <div className="text-left">
              <span className="block text-[10px] uppercase tracking-wider text-emerald-300 leading-none">
                Semáforo Financeiro
              </span>
              <span className="text-xs font-bold text-white flex items-center gap-1">
                {atual.texto} <Info className="w-3.5 h-3.5 text-emerald-300" />
              </span>
            </div>
          </button>

          <div className="flex items-center gap-1 bg-brand-950/60 px-2 py-1 rounded-lg border border-brand-800 overflow-x-auto">
            <span className="text-[10px] text-emerald-300 mr-1 shrink-0">
              Demo:
            </span>
            {["auto", "verde", "amarelo", "vermelho"].map((modo) => (
              <button
                key={modo}
                onClick={() => setSimuladorStatus(modo)}
                className={`px-2 py-0.5 rounded text-[11px] font-medium capitalize transition shrink-0 ${
                  simuladorStatus === modo
                    ? "bg-white text-brand-900 font-bold"
                    : "text-emerald-200 hover:bg-brand-800"
                }`}
              >
                {modo}
              </button>
            ))}
          </div>

          <button
            onClick={onAbrirModalSql}
            title="Ver estrutura do Banco SQL"
            className="p-2 rounded-lg bg-brand-800 hover:bg-brand-700 text-emerald-200 border border-brand-700 transition shrink-0"
          >
            <Database className="w-4 h-4" />
          </button>

          <button
            onClick={onSair}
            title="Voltar para Tela de Cadastro"
            className="p-2 rounded-lg bg-brand-800 hover:bg-red-600/80 text-emerald-200 hover:text-white border border-brand-700 transition shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}