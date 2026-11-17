import React, { useState } from "react";
import {
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  Sparkles,
  Calendar,
  Percent,
  X,
  GripVertical,
  Building2,
} from "lucide-react";

const COLUNAS = [
  {
    id: "a_pagar",
    titulo: "A Pagar",
    corBorda: "border-t-amber-500",
    badge: "bg-amber-100 text-amber-800",
    icon: Clock,
  },
  {
    id: "atrasado",
    titulo: "Atrasado",
    corBorda: "border-t-red-500",
    badge: "bg-red-100 text-red-800",
    icon: AlertCircle,
  },
  {
    id: "fazer_extra",
    titulo: "Precisa Fazer Extra para Pagar",
    corBorda: "border-t-purple-600",
    badge: "bg-purple-100 text-purple-800",
    icon: Sparkles,
  },
  {
    id: "pago",
    titulo: "Pago",
    corBorda: "border-t-brand-600",
    badge: "bg-emerald-100 text-brand-900",
    icon: CheckCircle2,
  },
];

export default function Kanban({
  dividas,
  onMoverDivida,
  onAdicionarDivida,
}) {
  const [cardSelecionado, setCardSelecionado] = useState(null);
  const [modalNovoAberto, setModalNovoAberto] = useState(false);
  const [cardArrastadoId, setCardArrastadoId] = useState(null);

  const [novaDivida, setNovaDivida] = useState({
    titulo: "",
    categoria: "Contas Fixas",
    coluna: "a_pagar",
    valorBase: "",
    jurosPercentual: "0",
    prazoMaximo: "25/11/2026",
    bancoOrigem: "Nubank",
    prioridade: "Alta",
  });

  const formatarMoeda = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const handleDrop = (colunaDestino) => {
    if (cardArrastadoId) {
      onMoverDivida(cardArrastadoId, colunaDestino);
      setCardArrastadoId(null);
    }
  };

  const handleCriar = (e) => {
    e.preventDefault();
    const base = parseFloat(novaDivida.valorBase) || 0;
    const juros = parseFloat(novaDivida.jurosPercentual) || 0;
    const total = base + (base * juros) / 100;

    onAdicionarDivida({
      id: `div-${Date.now()}`,
      titulo: novaDivida.titulo,
      categoria: novaDivida.categoria,
      coluna: novaDivida.coluna,
      valorBase: base,
      jurosPercentual: juros,
      valorTotal: total,
      prazoMaximo: novaDivida.prazoMaximo,
      dataPagamento:
        novaDivida.coluna === "pago"
          ? new Date().toLocaleDateString("pt-BR")
          : null,
      bancoOrigem: novaDivida.bancoOrigem,
      prioridade: novaDivida.prioridade,
    });

    setNovaDivida({
      titulo: "",
      categoria: "Contas Fixas",
      coluna: "a_pagar",
      valorBase: "",
      jurosPercentual: "0",
      prazoMaximo: "25/11/2026",
      bancoOrigem: "Nubank",
      prioridade: "Alta",
    });
    setModalNovoAberto(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full mb-2">
            Organização Visual de Dívidas
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Quadro Kanban Financeiro
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Arraste os cards entre colunas ou clique em qualquer conta para ver
            prazo máximo, juros e detalhes do pagamento.
          </p>
        </div>

        <button
          onClick={() => setModalNovoAberto(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition shrink-0"
        >
          <Plus className="w-5 h-5" />
          Nova Dívida / Conta
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {COLUNAS.map((col) => {
          const Icon = col.icon;
          const cardsColuna = dividas.filter((d) => d.coluna === col.id);
          const totalColuna = cardsColuna.reduce(
            (acc, item) => acc + item.valorTotal,
            0
          );

          return (
            <div
              key={col.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(col.id)}
              className={`bg-slate-100/80 rounded-2xl p-4 border border-slate-200 border-t-4 ${col.corBorda} flex flex-col min-h-[460px]`}
            >
              <div className="mb-4">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-slate-700 shrink-0" />
                    <h2 className="font-extrabold text-sm text-slate-900">
                      {col.titulo}
                    </h2>
                  </div>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${col.badge}`}
                  >
                    {cardsColuna.length}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-500">
                  Total:{" "}
                  <strong className="text-slate-800">
                    {formatarMoeda(totalColuna)}
                  </strong>
                </p>
              </div>

              <div className="space-y-3 flex-1">
                {cardsColuna.length === 0 && (
                  <div className="h-32 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center text-xs text-slate-400 text-center p-4">
                    Arraste uma conta para "{col.titulo}"
                  </div>
                )}

                {cardsColuna.map((item) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={() => setCardArrastadoId(item.id)}
                    onClick={() => setCardSelecionado(item)}
                    className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md hover:border-brand-500 cursor-pointer transition group"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-[11px] font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md">
                        {item.categoria}
                      </span>
                      <GripVertical className="w-4 h-4 text-slate-300 group-hover:text-slate-500" />
                    </div>

                    <h3 className="font-bold text-sm text-slate-900 mb-2 leading-snug">
                      {item.titulo}
                    </h3>

                    <div className="flex items-baseline justify-between mb-3">
                      <span className="text-lg font-extrabold text-slate-900">
                        {formatarMoeda(item.valorTotal)}
                      </span>
                      {item.jurosPercentual > 0 && (
                        <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">
                          +{item.jurosPercentual}% juros
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-slate-500 space-y-1 border-t border-slate-100 pt-2.5">
                      {item.coluna === "pago" ? (
                        <p className="text-brand-700 font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Pago em: {item.dataPagamento}
                        </p>
                      ) : (
                        <p className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          Prazo máximo: <strong>{item.prazoMaximo}</strong>
                        </p>
                      )}
                    </div>

                    {item.coluna !== "pago" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoverDivida(item.id, "pago");
                        }}
                        className="mt-3 w-full py-1.5 rounded-lg bg-brand-50 hover:bg-brand-600 text-brand-800 hover:text-white text-xs font-bold transition"
                      >
                        ✓ Marcar como Pago
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {cardSelecionado && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-brand-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider text-emerald-300 font-semibold">
                  Detalhes da Obrigação
                </span>
                <h3 className="text-lg font-extrabold">
                  {cardSelecionado.titulo}
                </h3>
              </div>
              <button
                onClick={() => setCardSelecionado(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-500 block">
                    Valor Original
                  </span>
                  <strong className="text-base font-bold text-slate-800">
                    {formatarMoeda(cardSelecionado.valorBase)}
                  </strong>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-500 block flex items-center gap-1">
                    <Percent className="w-3 h-3" /> Juros Aplicados
                  </span>
                  <strong
                    className={`text-base font-bold ${
                      cardSelecionado.jurosPercentual > 0
                        ? "text-red-600"
                        : "text-brand-600"
                    }`}
                  >
                    {cardSelecionado.jurosPercentual}% (
                    {formatarMoeda(
                      cardSelecionado.valorTotal - cardSelecionado.valorBase
                    )}
                    )
                  </strong>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-brand-50 border border-brand-200 flex items-center justify-between">
                <span className="font-bold text-brand-900">
                  {cardSelecionado.coluna === "pago"
                    ? "Total Pago:"
                    : "Total a Quitar:"}
                </span>
                <span className="text-xl font-extrabold text-brand-800">
                  {formatarMoeda(cardSelecionado.valorTotal)}
                </span>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3">
                <p className="flex justify-between">
                  <span className="text-slate-500">Prazo Máximo:</span>
                  <strong className="text-slate-800">
                    {cardSelecionado.prazoMaximo}
                  </strong>
                </p>
                <p className="flex justify-between">
                  <span className="text-slate-500">Data do Pagamento:</span>
                  <strong className="text-brand-700">
                    {cardSelecionado.dataPagamento || "Ainda não pago"}
                  </strong>
                </p>
                <p className="flex justify-between">
                  <span className="text-slate-500">Conta / Origem:</span>
                  <strong className="text-slate-800 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5" />{" "}
                    {cardSelecionado.bancoOrigem}
                  </strong>
                </p>
              </div>

              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  Mover para outra coluna:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {COLUNAS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        onMoverDivida(cardSelecionado.id, c.id);
                        setCardSelecionado(null);
                      }}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition ${
                        cardSelecionado.coluna === c.id
                          ? "bg-brand-900 text-white border-brand-900"
                          : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                      }`}
                    >
                      {c.titulo}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {modalNovoAberto && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCriar}
            className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="bg-brand-900 text-white p-5 flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Adicionar Nova Conta</h3>
              <button
                type="button"
                onClick={() => setModalNovoAberto(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nome da Dívida / Conta
                </label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Fatura Cartão, Mensalidade..."
                  value={novaDivida.titulo}
                  onChange={(e) =>
                    setNovaDivida({ ...novaDivida, titulo: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Valor (R$)
                  </label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    placeholder="150.00"
                    value={novaDivida.valorBase}
                    onChange={(e) =>
                      setNovaDivida({
                        ...novaDivida,
                        valorBase: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Juros (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={novaDivida.jurosPercentual}
                    onChange={(e) =>
                      setNovaDivida({
                        ...novaDivida,
                        jurosPercentual: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Coluna Inicial
                  </label>
                  <select
                    value={novaDivida.coluna}
                    onChange={(e) =>
                      setNovaDivida({ ...novaDivida, coluna: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  >
                    {COLUNAS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.titulo}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Prazo Máximo
                  </label>
                  <input
                    type="text"
                    value={novaDivida.prazoMaximo}
                    onChange={(e) =>
                      setNovaDivida({
                        ...novaDivida,
                        prazoMaximo: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalNovoAberto(false)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-200 text-sm font-semibold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold"
              >
                Salvar no Kanban
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
