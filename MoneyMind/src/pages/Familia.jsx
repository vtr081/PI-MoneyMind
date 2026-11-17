import React, { useState } from "react";
import {
  Users,
  UserPlus,
  PieChart,
  TrendingUp,
  X,
  CheckCircle2,
} from "lucide-react";

const CORES_MEMBROS = [
  { hex: "#16A34A", classe: "bg-brand-600" },
  { hex: "#0F4C30", classe: "bg-brand-800" },
  { hex: "#0284C7", classe: "bg-sky-600" },
  { hex: "#D97706", classe: "bg-amber-600" },
  { hex: "#7C3AED", classe: "bg-purple-600" },
  { hex: "#E11D48", classe: "bg-rose-600" },
];

export default function Familia({ membros, onAdicionarMembro }) {
  const [membroSelecionadoId, setMembroSelecionadoId] = useState(
    membros[0]?.id || null
  );
  const [modalAberto, setModalAberto] = useState(false);

  const [novoNome, setNovoNome] = useState("");
  const [novoParentesco, setNovoParentesco] = useState("Familiar");
  const [novoGasto, setNovoGasto] = useState("");
  const [novoDetalhe, setNovoDetalhe] = useState("");

  const formatarMoeda = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const totalFamilia = membros.reduce((acc, m) => acc + m.gastoMensal, 0);

  const membroSelecionado =
    membros.find((m) => m.id === membroSelecionadoId) || membros[0];

  const percentualSelecionado =
    totalFamilia > 0 && membroSelecionado
      ? ((membroSelecionado.gastoMensal / totalFamilia) * 100).toFixed(1)
      : "0.0";

  const handleCriarMembro = (e) => {
    e.preventDefault();
    const corEscolhida = CORES_MEMBROS[membros.length % CORES_MEMBROS.length];
    const valorNumerico = parseFloat(novoGasto) || 0;

    const novo = {
      id: `fam-${Date.now()}`,
      nome: novoNome.trim(),
      parentesco: novoParentesco.trim() || "Familiar",
      gastoMensal: valorNumerico,
      corHex: corEscolhida.hex,
      corClasse: corEscolhida.classe,
      principaisGastos: novoDetalhe
        ? novoDetalhe.split(",").map((s) => s.trim())
        : ["Gastos gerais do mês"],
    };

    onAdicionarMembro(novo);
    setMembroSelecionadoId(novo.id);
    setNovoNome("");
    setNovoParentesco("Familiar");
    setNovoGasto("");
    setNovoDetalhe("");
    setModalAberto(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full mb-2">
            Compartilhamento • Grupo Familiar
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Árvore de Gastos da Família
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Clique no ramo de qualquer integrante para ver seu gasto individual
            e quanto ele acrescenta no gráfico total.
          </p>
        </div>

        <button
          onClick={() => setModalAberto(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition shrink-0"
        >
          <UserPlus className="w-5 h-5" />
          Adicionar Familiar
        </button>
      </div>

      {/* TOPO DA ÁRVORE */}
      <div className="max-w-3xl mx-auto">
        <div className="bg-brand-900 text-white rounded-2xl p-6 sm:p-7 shadow-xl border-2 border-brand-700 relative">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
                <Users className="w-4 h-4" /> Valor Total Gasto da Família
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {formatarMoeda(totalFamilia)}
              </h2>
              <p className="text-xs text-emerald-200/80 mt-1">
                Soma consolidada de {membros.length} integrantes no grupo
              </p>
            </div>

            {membroSelecionado && (
              <div className="bg-brand-950/90 border border-brand-600 rounded-xl px-4 py-3 text-right">
                <span className="block text-[11px] uppercase tracking-wider text-emerald-300">
                  Impacto de {membroSelecionado.nome}
                </span>
                <strong className="text-xl sm:text-2xl font-extrabold text-brand-500">
                  +{percentualSelecionado}%
                </strong>
                <span className="block text-[11px] text-emerald-100/80">
                  acrescentados no gráfico total
                </span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-emerald-200">
              <span className="flex items-center gap-1.5 font-semibold">
                <PieChart className="w-3.5 h-3.5" /> Gráfico de Composição do
                Total Familiar
              </span>
              <span>100%</span>
            </div>

            <div className="w-full h-7 bg-brand-950 rounded-xl p-1 flex gap-1 overflow-hidden border border-brand-800">
              {membros.map((m) => {
                const perc =
                  totalFamilia > 0 ? (m.gastoMensal / totalFamilia) * 100 : 0;
                const ativo = m.id === membroSelecionado?.id;

                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMembroSelecionadoId(m.id)}
                    style={{
                      width: `${Math.max(perc, 4)}%`,
                      backgroundColor: m.corHex,
                    }}
                    title={`${m.nome}: ${formatarMoeda(
                      m.gastoMensal
                    )} (${perc.toFixed(1)}%)`}
                    className={`h-full rounded-lg transition-all duration-300 flex items-center justify-center text-[11px] font-extrabold text-white ${
                      ativo
                        ? "ring-2 ring-white scale-[1.02] brightness-110 z-10"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    {perc >= 12 ? `${perc.toFixed(0)}%` : ""}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {membros.map((m) => {
                const perc =
                  totalFamilia > 0
                    ? ((m.gastoMensal / totalFamilia) * 100).toFixed(1)
                    : "0.0";
                const ativo = m.id === membroSelecionado?.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMembroSelecionadoId(m.id)}
                    className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full transition ${
                      ativo
                        ? "bg-white text-brand-950 font-bold"
                        : "bg-brand-950/60 text-emerald-100 hover:bg-brand-800"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: m.corHex }}
                    />
                    <span>{m.nome}</span>
                    <span className="opacity-80">({perc}%)</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-1 h-8 bg-brand-600" />
          <div className="w-3.5 h-3.5 rounded-full bg-brand-600 ring-4 ring-brand-100" />
        </div>
      </div>

      {/* RAMIFICAÇÕES PARA CADA USUÁRIO ADICIONADO */}
      <div className="relative">
        {membros.length > 1 && (
          <div className="hidden md:block h-1 bg-brand-300 mx-auto max-w-5xl rounded-full" />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {membros.map((membro) => {
            const selecionado = membro.id === membroSelecionado?.id;
            const percentual =
              totalFamilia > 0
                ? ((membro.gastoMensal / totalFamilia) * 100).toFixed(1)
                : "0.0";

            return (
              <div key={membro.id} className="flex flex-col items-center">
                <div
                  className={`w-1 h-7 transition-colors ${
                    selecionado ? "bg-brand-600" : "bg-brand-300"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setMembroSelecionadoId(membro.id)}
                  className={`w-full text-left rounded-2xl p-5 border-2 transition-all ${
                    selecionado
                      ? "bg-white border-brand-600 shadow-lg -translate-y-1 ring-4 ring-brand-100"
                      : "bg-white border-slate-200 hover:border-brand-400 shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        style={{ backgroundColor: membro.corHex }}
                        className="w-10 h-10 rounded-xl text-white font-extrabold flex items-center justify-center text-sm shadow-sm shrink-0"
                      >
                        {membro.nome.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-slate-900 leading-tight">
                          {membro.nome}
                        </h3>
                        <span className="text-xs text-slate-500">
                          {membro.parentesco}
                        </span>
                      </div>
                    </div>

                    {selecionado && (
                      <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0" />
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-[11px] uppercase font-semibold text-slate-400 block">
                      Gasto no Mês
                    </span>
                    <p className="text-xl font-extrabold text-slate-900">
                      {formatarMoeda(membro.gastoMensal)}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span
                      className={`font-bold px-2.5 py-1 rounded-lg ${
                        selecionado
                          ? "bg-brand-600 text-white"
                          : "bg-brand-50 text-brand-800"
                      }`}
                    >
                      +{percentual}% no total
                    </span>
                    <span className="text-slate-400 font-medium">
                      {selecionado ? "Selecionado" : "Ver ramo"}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* PAINEL DE DETALHES DO RAMO CLICADO */}
      {membroSelecionado && (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 border border-brand-200 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-3.5 h-3.5 rounded-full"
                  style={{ backgroundColor: membroSelecionado.corHex }}
                />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
                  Detalhamento do Ramo Selecionado
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900">
                {membroSelecionado.nome} ({membroSelecionado.parentesco})
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                O gasto individual de{" "}
                <strong className="text-slate-900">
                  {formatarMoeda(membroSelecionado.gastoMensal)}
                </strong>{" "}
                representa e acrescenta exatamente{" "}
                <strong className="text-brand-700 text-base">
                  {percentualSelecionado}%
                </strong>{" "}
                no gráfico do valor total gasto da família (
                {formatarMoeda(totalFamilia)}).
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {membroSelecionado.principaisGastos.map((g, i) => (
                  <span
                    key={i}
                    className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-lg border border-slate-200"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-brand-50 border border-brand-200 rounded-2xl p-5 text-center shrink-0 min-w-[190px]">
              <TrendingUp className="w-6 h-6 text-brand-600 mx-auto mb-1" />
              <span className="text-3xl font-extrabold text-brand-900 block">
                {percentualSelecionado}%
              </span>
              <span className="text-xs font-semibold text-brand-700">
                Participação no Total
              </span>
              <div className="w-full bg-brand-200/70 h-2 rounded-full mt-3 overflow-hidden">
                <div
                  className="bg-brand-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${percentualSelecionado}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {modalAberto && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCriarMembro}
            className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="bg-brand-900 text-white p-5 flex items-center justify-between">
              <h3 className="text-lg font-extrabold">
                Adicionar Familiar ao Grupo
              </h3>
              <button
                type="button"
                onClick={() => setModalAberto(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nome do Familiar
                </label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Ana, Tia Maria..."
                  value={novoNome}
                  onChange={(e) => setNovoNome(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Parentesco
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Ex: Irmã, Cônjuge..."
                    value={novoParentesco}
                    onChange={(e) => setNovoParentesco(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Gasto no Mês (R$)
                  </label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="450.00"
                    value={novoGasto}
                    onChange={(e) => setNovoGasto(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Principais Gastos (separados por vírgula)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Mercado (R$ 250), Farmácia (R$ 100)"
                  value={novoDetalhe}
                  onChange={(e) => setNovoDetalhe(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                />
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalAberto(false)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-200 text-sm font-semibold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold"
              >
                Criar Ramo na Árvore
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
