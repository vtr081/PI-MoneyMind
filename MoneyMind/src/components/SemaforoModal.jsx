import React from "react";
import {
  X,
  ShieldCheck,
  AlertTriangle,
  AlertCircle,
  Scissors,
  Sparkles,
} from "lucide-react";

export default function SemaforoModal({
  aberto,
  onFechar,
  status,
  saldoTotal,
  valorComprometido,
  saldoLivre,
  valorExtraNecessario,
  gastosCortaveis,
}) {
  if (!aberto) return null;

  const formatarMoeda = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div
          className={`p-5 text-white flex items-center justify-between sticky top-0 ${
            status === "verde"
              ? "bg-brand-700"
              : status === "amarelo"
              ? "bg-amber-600"
              : "bg-red-600"
          }`}
        >
          <div className="flex items-center gap-3">
            {status === "verde" && <ShieldCheck className="w-7 h-7 shrink-0" />}
            {status === "amarelo" && <AlertTriangle className="w-7 h-7 shrink-0" />}
            {status === "vermelho" && <AlertCircle className="w-7 h-7 shrink-0" />}
            <div>
              <span className="text-xs uppercase tracking-wider opacity-90 font-semibold">
                Diagnóstico • Metodologia de Semáforo
              </span>
              <h3 className="text-lg font-extrabold">
                {status === "verde" && "Sinal Verde: Situação Financeira Livre"}
                {status === "amarelo" && "Sinal Amarelo: Mês Apertado (Atenção)"}
                {status === "vermelho" &&
                  "Sinal Vermelho: Orçamento Crítico / Comprometido"}
              </h3>
            </div>
          </div>
          <button
            onClick={onFechar}
            className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">
            <div>
              <span className="text-xs text-slate-500 block">Saldo Open Finance</span>
              <strong className="text-sm sm:text-base font-bold text-slate-800">
                {formatarMoeda(saldoTotal)}
              </strong>
            </div>
            <div className="border-x border-slate-200">
              <span className="text-xs text-slate-500 block">Já Comprometido</span>
              <strong className="text-sm sm:text-base font-bold text-amber-600">
                {formatarMoeda(valorComprometido)}
              </strong>
            </div>
            <div>
              <span className="text-xs text-slate-500 block">Realmente Livre</span>
              <strong
                className={`text-sm sm:text-base font-bold ${
                  saldoLivre >= 0 ? "text-brand-600" : "text-red-600"
                }`}
              >
                {formatarMoeda(saldoLivre)}
              </strong>
            </div>
          </div>

          {status === "verde" && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-2">
              <p className="text-sm font-bold text-brand-900">
                Observação Importante sobre seu Saldo:
              </p>
              <p className="text-sm text-brand-800 leading-relaxed">
                Seu mês está financeiramente livre, mas atenção:{" "}
                <strong>{formatarMoeda(valorComprometido)}</strong> do dinheiro
                que aparece na sua conta bancária{" "}
                <strong>já está comprometido</strong> com contas lançadas no seu
                quadro Kanban. Considere apenas{" "}
                <strong>{formatarMoeda(Math.max(saldoLivre, 0))}</strong> para
                novos gastos.
              </p>
            </div>
          )}

          {status === "amarelo" && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
              <p className="text-sm font-bold text-amber-900">
                Margem Reduzida até o Fim do Mês:
              </p>
              <p className="text-sm text-amber-800 leading-relaxed">
                Após descontar suas contas pendentes ({formatarMoeda(valorComprometido)}),
                sua margem livre está baixa. Evite parcelamentos novos e limite
                gastos variáveis a no máximo{" "}
                <strong>{formatarMoeda(Math.max(saldoLivre / 14, 15))}/dia</strong>.
              </p>
            </div>
          )}

          {status === "vermelho" && (
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-red-800 font-bold text-sm mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>Meta de Renda Extra Necessária:</span>
                </div>
                <p className="text-sm text-red-700">
                  Para quitar suas pendências sem atrasar ou entrar no rotativo,
                  você precisará gerar em média{" "}
                  <strong className="text-base underline">
                    {formatarMoeda(valorExtraNecessario)}
                  </strong>{" "}
                  de renda extra neste mês.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-2.5">
                  <Scissors className="w-4 h-4 text-red-500" />
                  Gastos Recomendados para Corte (Por Prioridade):
                </h4>
                <div className="space-y-2">
                  {gastosCortaveis.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {item.descricao}
                        </p>
                        <span className="text-xs text-slate-500">
                          {item.categoria} • Prioridade de corte:{" "}
                          <strong className="text-red-600">
                            {item.prioridadeCorte}
                          </strong>
                        </span>
                      </div>
                      <span className="text-sm font-bold text-red-600">
                        - {formatarMoeda(item.valor)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex justify-end">
          <button
            onClick={onFechar}
            className="px-5 py-2 rounded-xl bg-brand-900 hover:bg-brand-800 text-white text-sm font-semibold transition"
          >
            Entendi, voltar ao painel
          </button>
        </div>
      </div>
    </div>
  );
}
