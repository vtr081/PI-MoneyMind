import React, { useState } from "react";
import {
  Sun,
  Moon,
  User,
  Banknote,
  CheckCircle2,
  Palette,
} from "lucide-react";

export default function Configuracoes({
  tema,
  setTema,
  usuario,
  onAtualizarUsuario,
}) {
  const [nome, setNome] = useState(usuario.nome);
  const [salarioMensal, setSalarioMensal] = useState(
    String(usuario.salarioMensal)
  );
  const [salvo, setSalvo] = useState(false);

  const handleSalvarPerfil = (e) => {
    e.preventDefault();
    onAtualizarUsuario({
      ...usuario,
      nome: nome.trim() || usuario.nome,
      salarioMensal: parseFloat(salarioMensal) || usuario.salarioMensal,
    });
    setSalvo(true);
    setTimeout(() => setSalvo(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Cabeçalho */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full mb-2">
          Preferências do Sistema
        </span>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Configurações
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Alterne entre Modo Claro e Modo Escuro ou atualize seus dados básicos.
        </p>
      </div>

      {/* Seletor de Tema */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-brand-600" />
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Aparência e Tema
            </h2>
            <p className="text-xs text-slate-500">
              Escolha o visual de exibição do MoneyMind
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          {/* Opção Modo Claro */}
          <button
            type="button"
            onClick={() => setTema("claro")}
            className={`p-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-4 ${
              tema === "claro"
                ? "border-brand-600 ring-4 ring-brand-100 bg-brand-50/40"
                : "border-slate-200 hover:border-brand-400"
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <Sun className="w-6 h-6" />
              </div>
              {tema === "claro" && (
                <span className="inline-flex items-center gap-1 text-xs font-bold bg-brand-600 text-white px-2.5 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Ativo
                </span>
              )}
            </div>

            <div className="w-full rounded-xl bg-slate-100 p-3 border border-slate-200 space-y-2">
              <div className="h-2.5 w-20 rounded bg-brand-900" />
              <div className="h-6 w-full rounded-lg bg-white border border-slate-200" />
            </div>

            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                Modo Claro
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Fundo claro de alta legibilidade para uso durante o dia.
              </p>
            </div>
          </button>

          {/* Opção Modo Escuro */}
          <button
            type="button"
            onClick={() => setTema("escuro")}
            className={`p-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-4 ${
              tema === "escuro"
                ? "border-brand-500 ring-4 ring-brand-500/20 bg-brand-50/40"
                : "border-slate-200 hover:border-brand-400"
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <div className="w-11 h-11 rounded-xl bg-slate-800 text-emerald-400 flex items-center justify-center">
                <Moon className="w-6 h-6" />
              </div>
              {tema === "escuro" && (
                <span className="inline-flex items-center gap-1 text-xs font-bold bg-brand-600 text-white px-2.5 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Ativo
                </span>
              )}
            </div>

            <div className="w-full rounded-xl bg-slate-950 p-3 border border-slate-800 space-y-2">
              <div className="h-2.5 w-20 rounded bg-brand-500" />
              <div className="h-6 w-full rounded-lg bg-slate-900 border border-slate-800" />
            </div>

            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                Modo Escuro
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Interface escura confortável para ambientes com pouca luz.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Edição Rápida de Perfil */}
      <form
        onSubmit={handleSalvarPerfil}
        className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4"
      >
        <h2 className="text-lg font-extrabold text-slate-900">
          Dados do Perfil
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Nome de Exibição
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Salário Mensal Base (R$)
            </label>
            <div className="relative">
              <Banknote className="w-4 h-4 text-brand-600 absolute left-3.5 top-3" />
              <input
                type="number"
                step="0.01"
                min="0"
                value={salarioMensal}
                onChange={(e) => setSalarioMensal(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-brand-900 focus:outline-none focus:border-brand-600"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {salvo ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600">
              <CheckCircle2 className="w-4 h-4" /> Alterações salvas!
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm transition"
          >
            Salvar Dados
          </button>
        </div>
      </form>
    </div>
  );
}