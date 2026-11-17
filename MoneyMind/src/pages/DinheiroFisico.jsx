import React, { useState } from "react";
import {
  Banknote,
  Plus,
  Trash2,
  MessageCircle,
  Sparkles,
  Calendar,
  Tag,
  Send,
  CheckCircle2,
} from "lucide-react";

export default function DinheiroFisico({
  gastosFisicos,
  onAdicionarGastoFisico,
  onRemoverGastoFisico,
}) {
  const [descricao, setDescricao] = useState("");
  const [categoria, setCategoria] = useState("Alimentação");
  const [valor, setValor] = useState("");
  const [mensagemSimulada, setMensagemSimulada] = useState(
    "Gastei R$ 12,00 no lanche da faculdade em dinheiro"
  );

  const formatarMoeda = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const totalFisico = gastosFisicos.reduce((acc, g) => acc + g.valor, 0);

  const handleRegistrar = (e) => {
    e.preventDefault();
    const valorNum = parseFloat(valor);
    if (!descricao.trim() || isNaN(valorNum) || valorNum <= 0) return;

    onAdicionarGastoFisico({
      id: `fis-${Date.now()}`,
      descricao: descricao.trim(),
      categoria,
      valor: valorNum,
      data: new Date().toLocaleDateString("pt-BR"),
      origem: "App Web",
    });

    setDescricao("");
    setValor("");
  };

  const handleSimularWhatsApp = () => {
    const match = mensagemSimulada.match(/(\d+[.,]?\d*)/);
    const valorExtraido = match
      ? parseFloat(match[1].replace(",", "."))
      : 12.0;

    onAdicionarGastoFisico({
      id: `fis-${Date.now()}`,
      descricao: mensagemSimulada,
      categoria: "Registro Rápido",
      valor: valorExtraido,
      data: new Date().toLocaleDateString("pt-BR"),
      origem: "Simulação WhatsApp",
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full mb-2">
            Hibridez no Registro • Carteira Física
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Controle de Gastos em Dinheiro Físico
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Anote aqui o que você pagou em notas ou moedas para nenhum gasto
            ficar de fora do seu controle mensal.
          </p>
        </div>

        <div className="bg-brand-900 text-white px-5 py-3.5 rounded-2xl flex items-center gap-3.5 shrink-0">
          <div className="w-11 h-11 rounded-xl bg-brand-600 flex items-center justify-center">
            <Banknote className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-emerald-300">
              Total em Dinheiro Físico
            </span>
            <strong className="text-2xl font-extrabold">
              {formatarMoeda(totalFisico)}
            </strong>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <form
            onSubmit={handleRegistrar}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4"
          >
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-brand-600" />
              Anotar Novo Gasto em Espécie
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-sm">
              <div className="sm:col-span-5">
                <label className="block font-semibold text-slate-700 mb-1">
                  O que você pagou?
                </label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Lanche, Ônibus, Padaria..."
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="block font-semibold text-slate-700 mb-1">
                  Categoria
                </label>
                <select
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-brand-600"
                >
                  <option value="Alimentação">Alimentação</option>
                  <option value="Transporte">Transporte</option>
                  <option value="Lazer">Lazer</option>
                  <option value="Cuidados Pessoais">Cuidados Pessoais</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <label className="block font-semibold text-slate-700 mb-1">
                  Valor (R$)
                </label>
                <input
                  required
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="15.00"
                  value={valor}
                  onChange={(e) => setValor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-brand-900 focus:outline-none focus:border-brand-600"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                Salvar Anotação
              </button>
            </div>
          </form>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-900">
                Histórico de Dinheiro Físico ({gastosFisicos.length})
              </h2>
              <span className="text-xs text-slate-500">
                Gastos fora do extrato bancário
              </span>
            </div>

            {gastosFisicos.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-8">
                Nenhum gasto em dinheiro físico anotado ainda.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {gastosFisicos.map((item) => (
                  <div
                    key={item.id}
                    className="py-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-brand-700 flex items-center justify-center shrink-0">
                        <Banknote className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          {item.descricao}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                          <span className="inline-flex items-center gap-1">
                            <Tag className="w-3 h-3" /> {item.categoria}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {item.data}
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                            {item.origem}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-extrabold text-slate-900">
                        - {formatarMoeda(item.valor)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoverGastoFisico(item.id)}
                        title="Remover anotação"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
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

        <div className="bg-gradient-to-b from-brand-900 to-brand-950 text-white rounded-2xl p-6 shadow-lg border border-brand-800 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Próxima Atualização
            </span>

            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-brand-950 flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-extrabold leading-snug">
                Anotação via WhatsApp (Em Breve)
              </h2>
            </div>

            <p className="text-xs text-emerald-100/80 leading-relaxed mb-5">
              Para facilitar ainda mais o dia a dia, o usuário poderá enviar uma
              mensagem simples no WhatsApp do <strong>MoneyMind</strong> logo
              após pagar algo em dinheiro, e nossa IA registrará
              automaticamente aqui.
            </p>

            <div className="bg-brand-950/90 rounded-xl p-3.5 border border-brand-800 space-y-3 mb-4">
              <div className="flex justify-end">
                <div className="bg-brand-600 text-white text-xs p-2.5 rounded-xl rounded-tr-none max-w-[85%] shadow">
                  {mensagemSimulada}
                  <span className="block text-[9px] text-emerald-100 text-right mt-1">
                    14:32 ✓✓
                  </span>
                </div>
              </div>

              <div className="flex justify-start">
                <div className="bg-slate-800 text-emerald-50 text-xs p-2.5 rounded-xl rounded-tl-none max-w-[90%] border border-slate-700">
                  <strong className="text-emerald-400 block mb-0.5">
                    MoneyMind Bot 🤖
                  </strong>
                  Anotado! Gasto em dinheiro físico registrado e descontado do
                  seu limite diário.
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-brand-800">
            <label className="block text-[11px] font-semibold text-emerald-300">
              Simular envio de mensagem (Preview):
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={mensagemSimulada}
                onChange={(e) => setMensagemSimulada(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-brand-950 border border-brand-700 text-xs text-white focus:outline-none focus:border-brand-500"
              />
              <button
                type="button"
                onClick={handleSimularWhatsApp}
                title="Testar lançamento simulado"
                className="px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-brand-950 font-bold text-xs flex items-center gap-1 transition shrink-0"
              >
                <Send className="w-3.5 h-3.5" /> Testar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
