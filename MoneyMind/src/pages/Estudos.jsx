import React, { useState } from "react";
import {
  Lightbulb,
  BookOpen,
  CalendarClock,
  Calculator,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  DICAS_DIARIAS,
  SITUACOES_SALARIO,
  MODULOS_EDUCACAO,
} from "../data/mockData";

export default function Estudos({ salarioPadrao }) {
  const [indiceDica, setIndiceDica] = useState(0);
  const [dicasAplicadas, setDicasAplicadas] = useState([]);
  const [modulosConcluidos, setModulosConcluidos] = useState(["mod-1"]);
  const [salarioSimulado, setSalarioSimulado] = useState(salarioPadrao);

  const dicaAtual = DICAS_DIARIAS[indiceDica];

  const formatarMoeda = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const toggleDicaAplicada = (id) => {
    setDicasAplicadas((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleModulo = (id) => {
    setModulosConcluidos((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full mb-2">
          Educação Financeira na Prática
        </span>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Central de Estudos & Dicas Diárias
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Aprenda a cuidar do seu primeiro salário com orientações simples para
          cada momento do seu mês.
        </p>
      </div>

      {/* Destaque: Dica Diária Interativa */}
      <div className="bg-gradient-to-br from-brand-900 to-brand-800 text-white rounded-2xl p-6 sm:p-8 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-emerald-300 font-bold">
                Dica Diária • #{indiceDica + 1} de {DICAS_DIARIAS.length}
              </span>
              <p className="text-xs text-emerald-100/80">{dicaAtual.tag}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setIndiceDica((prev) =>
                  prev === 0 ? DICAS_DIARIAS.length - 1 : prev - 1
                )
              }
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
              title="Dica anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() =>
                setIndiceDica((prev) => (prev + 1) % DICAS_DIARIAS.length)
              }
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
              title="Próxima dica"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-semibold text-amber-300">
            Situação do dia: {dicaAtual.situacao}
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold">
            {dicaAtual.titulo}
          </h2>
          <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed">
            {dicaAtual.dica}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-brand-950/70 text-emerald-300 px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-4 h-4" /> Impacto médio:{" "}
            {dicaAtual.economiaEstimada}
          </span>

          <button
            onClick={() => toggleDicaAplicada(dicaAtual.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              dicasAplicadas.includes(dicaAtual.id)
                ? "bg-emerald-400 text-brand-950"
                : "bg-white text-brand-900 hover:bg-emerald-50"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {dicasAplicadas.includes(dicaAtual.id)
              ? "Dica aplicada hoje!"
              : "Marcar dica como aplicada"}
          </button>
        </div>
      </div>

      {/* Guia Prático */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <CalendarClock className="w-5 h-5 text-brand-600" />
          <h2 className="text-lg font-extrabold text-slate-900">
            Como agir em cada fase do seu salário no mês
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SITUACOES_SALARIO.map((item, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
            >
              <span
                className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  item.cor === "emerald"
                    ? "bg-emerald-100 text-brand-900"
                    : item.cor === "amber"
                    ? "bg-amber-100 text-amber-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {item.periodo}
              </span>
              <h3 className="font-extrabold text-sm text-slate-900">
                {item.status}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.orientacao}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Módulos + Simulador 50-30-20 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-600" />
              <h2 className="text-lg font-extrabold text-slate-900">
                Trilha Básica para Jovens
              </h2>
            </div>
            <span className="text-xs font-bold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full">
              {modulosConcluidos.length}/{MODULOS_EDUCACAO.length} concluídos
            </span>
          </div>

          <div className="space-y-3">
            {MODULOS_EDUCACAO.map((mod) => {
              const feito = modulosConcluidos.includes(mod.id);
              return (
                <div
                  key={mod.id}
                  onClick={() => toggleModulo(mod.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition ${
                    feito
                      ? "bg-brand-50/70 border-brand-200"
                      : "bg-white hover:bg-slate-50 border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-sm text-slate-900">
                      {mod.titulo}
                    </h3>
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        feito ? "text-brand-600" : "text-slate-300"
                      }`}
                    />
                  </div>
                  <p className="text-xs text-slate-600 mb-2">{mod.resumo}</p>
                  <span className="text-[11px] font-semibold text-slate-400">
                    Leitura: {mod.duracao} • Nível {mod.nivel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Calculator className="w-5 h-5 text-brand-600" />
              <h2 className="text-lg font-extrabold text-slate-900">
                Simulador Inteligente do Salário (50-30-20)
              </h2>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Ajuste o valor do salário para ver como dividir seu dinheiro sem
              chegar zerado no dia 20.
            </p>

            <div className="mb-5">
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                Seu Salário Mensal (R$)
              </label>
              <input
                type="number"
                value={salarioSimulado}
                onChange={(e) =>
                  setSalarioSimulado(Math.max(0, Number(e.target.value)))
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 font-extrabold text-lg text-brand-900 focus:outline-none focus:border-brand-600"
              />
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-brand-50 border border-brand-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-brand-800 block">
                    50% • Gastos Essenciais
                  </span>
                  <span className="text-xs text-slate-500">
                    Transporte, faculdade, contas básicas
                  </span>
                </div>
                <strong className="text-base font-extrabold text-brand-900">
                  {formatarMoeda(salarioSimulado * 0.5)}
                </strong>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-amber-800 block">
                    30% • Lazer e Desejos
                  </span>
                  <span className="text-xs text-slate-500">
                    Saídas, compras online, delivery
                  </span>
                </div>
                <strong className="text-base font-extrabold text-amber-900">
                  {formatarMoeda(salarioSimulado * 0.3)}
                </strong>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-100/70 border border-emerald-300 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-brand-900 block">
                    20% • Quitar Dívidas / Reserva
                  </span>
                  <span className="text-xs text-slate-600">
                    Coluna "Fazer Extra" e emergência
                  </span>
                </div>
                <strong className="text-base font-extrabold text-brand-900">
                  {formatarMoeda(salarioSimulado * 0.2)}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
