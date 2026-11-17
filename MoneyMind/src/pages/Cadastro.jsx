import React, { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Banknote,
  Building2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { USUARIO_INICIAL } from "../data/mockData";

const BANCOS_DISPONIVEIS = [
  { id: "nubank", banco: "Nubank", saldoPadrao: 680.5 },
  { id: "inter", banco: "Banco Inter", saldoPadrao: 439.5 },
  { id: "itau", banco: "Itaú", saldoPadrao: 520.0 },
  { id: "caixa", banco: "Caixa", saldoPadrao: 310.0 },
];

export default function Cadastro({ onConcluirCadastro }) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("19");
  const [perfil, setPerfil] = useState("Universitário • Estágio Meio Período");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [salarioMensal, setSalarioMensal] = useState("1450");
  const [bancosSelecionados, setBancosSelecionados] = useState([
    "nubank",
    "inter",
  ]);

  const toggleBanco = (id) => {
    setBancosSelecionados((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const contasOpenFinance = BANCOS_DISPONIVEIS.filter((b) =>
      bancosSelecionados.includes(b.id)
    ).map((b) => ({
      id: b.id,
      banco: b.banco,
      saldo: b.saldoPadrao,
      status: "Sincronizado",
    }));

    const novoUsuario = {
      nome: nome.trim() || "Lucas",
      idade: Number(idade) || 19,
      perfil,
      email: email.trim() || "usuario@moneymind.com",
      salarioMensal: parseFloat(salarioMensal) || 1450.0,
      contasOpenFinance,
    };

    onConcluirCadastro(novoUsuario);
  };

  const formatarMoeda = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Coluna Esquerda: Identidade Visual e Proposta do MoneyMind */}
      <div className="lg:w-5/12 bg-brand-900 text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3.5 mb-10">
            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-brand-600 shadow-lg border border-brand-500/40 shrink-0">
              <img
                src="/logo-moneymind.jpg"
                alt="Logo MoneyMind"
                className="w-full h-full object-cover scale-[1.18]"
              />
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight block leading-none">
                Money<span className="text-brand-500">Mind</span>
              </span>
              <span className="text-xs text-emerald-300 font-medium">
                Toda sua Gestão Financeira em um só lugar
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-brand-800 text-emerald-200 px-3 py-1 rounded-full border border-brand-700 mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Feito para quem está começando
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-4">
            Aprenda a cuidar do seu dinheiro antes que o mês acabe.
          </h1>

          <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed mb-8">
            Conecte suas contas via Open Finance, visualize quanto realmente
            está livre do seu salário e organize suas dívidas com nossa
            Metodologia de Semáforo e Quadro Kanban.
          </p>

          <div className="space-y-3.5">
            {[
              "Integração automática com seus bancos via Open Finance",
              "Semáforo financeiro alertando comprometimento e cortes",
              "Quadro Kanban visual para nunca mais atrasar contas",
              "Árvore de gastos familiares e controle de dinheiro físico",
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-brand-500 shrink-0" />
                <span className="text-emerald-50">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-10 pt-6 border-t border-brand-800 flex items-center justify-between text-xs text-emerald-300/80">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-brand-500" /> Dados protegidos
            (LGPD & Open Finance)
          </span>
          <span>PI • Senac</span>
        </div>
      </div>

      {/* Coluna Direita: Formulário de Cadastro */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-xl bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Criar sua conta
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Preencha seus dados iniciais para configurar seu painel
              </p>
            </div>

            <button
              type="button"
              onClick={() => onConcluirCadastro(USUARIO_INICIAL)}
              className="text-xs font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 px-3 py-2 rounded-xl transition"
            >
              Entrar como Demo (Lucas)
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  Nome Completo
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    required
                    type="text"
                    placeholder="Ex: Lucas Oliveira"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Idade
                </label>
                <input
                  required
                  type="number"
                  min="14"
                  max="99"
                  value={idade}
                  onChange={(e) => setIdade(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    required
                    type="email"
                    placeholder="lucas@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Senha
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    required
                    type="password"
                    placeholder="••••••••"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-600"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Salário Mensal Líquido (R$)
                </label>
                <div className="relative">
                  <Banknote className="w-4 h-4 text-brand-600 absolute left-3.5 top-3" />
                  <input
                    required
                    type="number"
                    step="0.01"
                    min="0"
                    value={salarioMensal}
                    onChange={(e) => setSalarioMensal(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-brand-900 focus:outline-none focus:border-brand-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Momento Profissional
                </label>
                <select
                  value={perfil}
                  onChange={(e) => setPerfil(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-brand-600"
                >
                  <option value="Universitário • Estágio Meio Período">
                    Universitário • Estágio
                  </option>
                  <option value="Jovem Aprendiz • Primeiro Salário">
                    Jovem Aprendiz
                  </option>
                  <option value="Primeiro Emprego CLT">
                    Primeiro Emprego CLT
                  </option>
                  <option value="Autônomo / Freelancer">
                    Autônomo / Freelancer
                  </option>
                </select>
              </div>
            </div>

            <div className="pt-1">
              <label className="block font-semibold text-slate-700 mb-1.5">
                Acoplar Contas Bancárias (Simulação Open Finance)
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {BANCOS_DISPONIVEIS.map((item) => {
                  const ativo = bancosSelecionados.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleBanco(item.id)}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between transition ${
                        ativo
                          ? "bg-brand-50 border-brand-600 ring-1 ring-brand-600"
                          : "bg-white border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Building2
                          className={`w-4 h-4 ${
                            ativo ? "text-brand-700" : "text-slate-400"
                          }`}
                        />
                        <div>
                          <span className="block text-xs font-bold text-slate-800">
                            {item.banco}
                          </span>
                          <span className="text-[11px] text-slate-500">
                            Saldo: {formatarMoeda(item.saldoPadrao)}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          ativo
                            ? "bg-brand-600 text-white"
                            : "border border-slate-300"
                        }`}
                      >
                        {ativo ? "✓" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3.5 px-5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 transition"
            >
              Concluir Cadastro e Acessar Painel
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
