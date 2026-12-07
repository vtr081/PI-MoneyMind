import React, { useState } from "react";
import {
  Wallet,
  Lock,
  CheckCircle2,
  Banknote,
  Building2,
  ArrowUpRight,
  ArrowDownRight,
  Info,
  Scissors,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function Inicio({
  usuario,
  saldoTotal,
  valorComprometido,
  totalGastosFisicos,
  saldoLivre,
  valorExtraNecessario,
  statusSemaforo,
  extrato,
  dividas,
  onAbrirModalSemaforo,
  onIrParaKanban,
}) {
  const [filtroBanco, setFiltroBanco] = useState("Todos");

  const formatarMoeda = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const percentualComprometido = Math.min(
    Math.round((valorComprometido / (saldoTotal || 1)) * 100),
    100
  );

  const extratoFiltrado =
    filtroBanco === "Todos"
      ? extrato
      : extrato.filter((item) => item.banco === filtroBanco);

  const gastosCortaveis = extrato.filter((item) => item.cortavel);

  return (
    <div className="space-y-6">
      {/* Saudação e Conexão Open Finance */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full mb-2">
            Visão Geral • Open Finance Conectado
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Olá, {usuario.nome}! 👋
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {usuario.perfil} • Acompanhe quanto do seu dinheiro está realmente
            livre hoje.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {usuario.contasOpenFinance.map((conta) => (
            <div
              key={conta.id}
              className="bg-brand-50/70 border border-brand-100 rounded-xl px-4 py-2.5 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-brand-900 text-white flex items-center justify-center">
                <Building2 className="w-4 h-4" />
                <img src="MoneyMind/public/Nubank-Logo.png" alt="" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {conta.banco}
                </p>
                <p className="text-sm font-extrabold text-brand-900">
                  {formatarMoeda(conta.saldo)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Cards Principais */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase text-slate-500">
              Saldo Total em Conta
            </span>
            <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">
            {formatarMoeda(saldoTotal)}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Soma automática via Open Finance
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase text-slate-500">
              Valor Comprometido
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-amber-600">
            {formatarMoeda(valorComprometido)}
          </p>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-amber-500 h-full rounded-full transition-all"
              style={{ width: `${percentualComprometido}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {percentualComprometido}% reservado + {formatarMoeda(totalGastosFisicos)} físico
          </p>
        </div>

        <div className="bg-brand-900 text-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase text-emerald-200">
              Saldo Realmente Livre
            </span>
            <div className="w-9 h-9 rounded-xl bg-brand-700 text-emerald-300 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <p
            className={`text-2xl font-extrabold ${
              saldoLivre >= 0 ? "text-white" : "text-red-300"
            }`}
          >
            {formatarMoeda(saldoLivre)}
          </p>
          <p className="text-xs text-emerald-200/90 mt-1">
            {saldoLivre >= 0
              ? "Disponível após dívidas e dinheiro físico"
              : "Falta dinheiro para cobrir as contas"}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase text-slate-500">
              Salário Mensal Base
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-brand-600 flex items-center justify-center">
              <Banknote className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">
            {formatarMoeda(usuario.salarioMensal)}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Meta diária segura:{" "}
            <strong className="text-brand-700">
              {formatarMoeda(Math.max(saldoLivre / 15, 0))}/dia
            </strong>
          </p>
        </div>
      </div>

      {/* Painel Destaque da Metodologia de Semáforo + Resumo Kanban */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Metodologia de Semáforo MoneyMind
                </h2>
                <p className="text-xs text-slate-500">
                  Clique na bolinha do topo ou no botão abaixo para ver as
                  recomendações inteligentes
                </p>
              </div>
              <div className="flex items-center gap-2 bg-slate-900 px-3 py-2 rounded-full">
                <span
                  className={`w-4 h-4 rounded-full transition ${
                    statusSemaforo === "vermelho"
                      ? "bg-red-500 shadow-[0_0_12px_#ef4444]"
                      : "bg-red-950/60"
                  }`}
                />
                <span
                  className={`w-4 h-4 rounded-full transition ${
                    statusSemaforo === "amarelo"
                      ? "bg-amber-400 shadow-[0_0_12px_#fbbf24]"
                      : "bg-amber-950/60"
                  }`}
                />
                <span
                  className={`w-4 h-4 rounded-full transition ${
                    statusSemaforo === "verde"
                      ? "bg-emerald-400 shadow-[0_0_12px_#34d399]"
                      : "bg-emerald-950/60"
                  }`}
                />
              </div>
            </div>

            {statusSemaforo === "verde" && (
              <div className="p-4 rounded-xl bg-brand-50 border border-brand-200 text-brand-900 space-y-2">
                <p className="font-bold text-sm">
                  🟢 Mês Livre — Atenção ao Comprometimento!
                </p>
                <p className="text-sm leading-relaxed">
                  Você tem saldo positivo para fechar o mês, porém{" "}
                  <strong>{formatarMoeda(valorComprometido)}</strong> já estão
                  comprometidos com suas dívidas em aberto. Não confunda o
                  saldo total do banco com dinheiro livre para gastar.
                </p>
              </div>
            )}

            {statusSemaforo === "amarelo" && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 space-y-2">
                <p className="font-bold text-sm">
                  🟡 Mês Apertado — Controle Redobrado!
                </p>
                <p className="text-sm leading-relaxed">
                  Suas contas comprometem grande parte do seu saldo atual.
                  Evite compras por impulso na internet e mantenha seus gastos
                  diários dentro do limite recomendado.
                </p>
              </div>
            )}

            {statusSemaforo === "vermelho" && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 space-y-3">
                <p className="font-bold text-sm">
                  🔴 Mês no Vermelho — Plano de Corte e Renda Extra Ativado!
                </p>
                <p className="text-sm leading-relaxed">
                  Seu orçamento atual não cobre todas as dívidas. Você precisará
                  fazer em média{" "}
                  <strong>{formatarMoeda(valorExtraNecessario)}</strong> de
                  renda extra e cortar gastos de menor prioridade como{" "}
                  <strong>
                    {gastosCortaveis.map((g) => g.descricao).join(", ")}
                  </strong>
                  .
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={onAbrirModalSemaforo}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition"
            >
              <Info className="w-4 h-4" />
              Ver Diagnóstico Completo & Cortes
            </button>

            <button
              onClick={onIrParaKanban}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-800 hover:text-brand-600 transition"
            >
              Organizar contas no Kanban <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resumo Rápido das Colunas do Kanban */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 mb-1">
              Resumo das Dívidas
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Sincronizado em tempo real com seu quadro Kanban
            </p>

            <div className="space-y-3">
              {[
                { id: "a_pagar", label: "A Pagar", cor: "bg-amber-500" },
                { id: "atrasado", label: "Atrasado", cor: "bg-red-500" },
                {
                  id: "fazer_extra",
                  label: "Precisa Fazer Extra",
                  cor: "bg-purple-600",
                },
                { id: "pago", label: "Pago", cor: "bg-brand-600" },
              ].map((col) => {
                const itens = dividas.filter((d) => d.coluna === col.id);
                const soma = itens.reduce((acc, i) => acc + i.valorTotal, 0);
                return (
                  <div
                    key={col.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${col.cor}`} />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {col.label}
                        </p>
                        <span className="text-xs text-slate-400">
                          {itens.length} {itens.length === 1 ? "conta" : "contas"}
                        </span>
                      </div>
                    </div>
                    <span className="text-sm font-extrabold text-slate-900">
                      {formatarMoeda(soma)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {valorExtraNecessario > 0 && (
            <div className="mt-4 p-3 rounded-xl bg-purple-50 border border-purple-200 flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-purple-600 shrink-0" />
              <p className="text-xs text-purple-900">
                Meta de renda extra no Kanban:{" "}
                <strong>{formatarMoeda(valorExtraNecessario)}</strong>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mini-Extrato Open Finance */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Movimentações Recentes (Open Finance)
            </h2>
            <p className="text-xs text-slate-500">
              Categorização automática identificando gastos que podem ser
              cortados
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            {["Todos", "Nubank", "Banco Inter"].map((banco) => (
              <button
                key={banco}
                onClick={() => setFiltroBanco(banco)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  filtroBanco === banco
                    ? "bg-brand-900 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {banco}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {extratoFiltrado.map((mov) => (
            <div
              key={mov.id}
              className="py-3.5 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    mov.tipo === "entrada"
                      ? "bg-emerald-50 text-brand-600"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {mov.tipo === "entrada" ? (
                    <ArrowUpRight className="w-5 h-5" />
                  ) : (
                    <ArrowDownRight className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {mov.descricao}
                  </p>
                  <p className="text-xs text-slate-500">
                    {mov.banco} • {mov.categoria} • {mov.data}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {mov.cortavel && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-red-50 text-red-600 px-2.5 py-1 rounded-full border border-red-100">
                    <Scissors className="w-3 h-3" /> Cortável ({mov.prioridadeCorte})
                  </span>
                )}
                <span
                  className={`text-sm font-extrabold ${
                    mov.tipo === "entrada" ? "text-brand-600" : "text-slate-800"
                  }`}
                >
                  {mov.tipo === "entrada" ? "+" : "-"}{" "}
                  {formatarMoeda(mov.valor)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
