import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SemaforoModal from "./components/SemaforoModal";
import Cadastro from "./pages/Cadastro";
import Inicio from "./pages/Inicio";
import Kanban from "./pages/Kanban";
import Familia from "./pages/Familia";
import DinheiroFisico from "./pages/DinheiroFisico";
import Estudos from "./pages/Estudos";
import Configuracoes from "./pages/Configuracoes";
import {
  EXTRATO_OPEN_FINANCE,
  DIVIDAS_INICIAIS,
  FAMILIA_INICIAL,
  GASTOS_FISICOS_INICIAIS,
} from "./data/mockData";
import { X, Database } from "lucide-react";

const SQL_PREVIEW = `-- Estrutura SQL do Projeto Integrador MoneyMind
CREATE TABLE usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  salario_mensal DECIMAL(10,2) NOT NULL
);

CREATE TABLE grupo_familiar (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome_grupo VARCHAR(80) NOT NULL
);

CREATE TABLE membros_familia (
  id INT PRIMARY KEY AUTO_INCREMENT,
  grupo_id INT NOT NULL,
  nome VARCHAR(100) NOT NULL,
  parentesco VARCHAR(50),
  gasto_mensal DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  FOREIGN KEY (grupo_id) REFERENCES grupo_familiar(id)
);

CREATE TABLE dividas_kanban (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT NOT NULL,
  titulo VARCHAR(120) NOT NULL,
  coluna ENUM('a_pagar','atrasado','fazer_extra','pago') DEFAULT 'a_pagar',
  valor_base DECIMAL(10,2) NOT NULL,
  juros_percentual DECIMAL(5,2) DEFAULT 0.00,
  valor_total DECIMAL(10,2) NOT NULL,
  prazo_maximo DATE NOT NULL,
  data_pagamento DATE NULL
);

CREATE TABLE gastos_dinheiro_fisico (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT NOT NULL,
  descricao VARCHAR(150) NOT NULL,
  categoria VARCHAR(60),
  valor DECIMAL(10,2) NOT NULL,
  origem ENUM('APP_WEB', 'WHATSAPP_BOT') DEFAULT 'APP_WEB',
  data_registro DATE NOT NULL
);`;

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [abaAtiva, setAbaAtiva] = useState("inicio");
  const [dividas, setDividas] = useState(DIVIDAS_INICIAIS);
  const [membrosFamilia, setMembrosFamilia] = useState(FAMILIA_INICIAL);
  const [gastosFisicos, setGastosFisicos] = useState(GASTOS_FISICOS_INICIAIS);

  const [tema, setTema] = useState(() => {
    const salvo = localStorage.getItem("moneymind_tema");
    return salvo === "escuro" ? "escuro" : "claro";
  });

  const [simuladorStatus, setSimuladorStatus] = useState("auto");
  const [modalSemaforoAberto, setModalSemaforoAberto] = useState(false);
  const [modalSqlAberto, setModalSqlAberto] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (tema === "escuro") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("moneymind_tema", tema);
  }, [tema]);

  if (!usuario) {
    return (
      <Cadastro
        onConcluirCadastro={(dadosUsuario) => {
          setUsuario(dadosUsuario);
          setMembrosFamilia((prev) =>
            prev.map((m, idx) =>
              idx === 0 ? { ...m, nome: `${dadosUsuario.nome} (Você)` } : m
            )
          );
          setAbaAtiva("inicio");
        }}
      />
    );
  }

  const saldoTotal = usuario.contasOpenFinance.reduce(
    (acc, conta) => acc + conta.saldo,
    0
  );

  const valorComprometido = dividas
    .filter((d) => d.coluna !== "pago")
    .reduce((acc, d) => acc + d.valorTotal, 0);

  const totalGastosFisicos = gastosFisicos.reduce((acc, g) => acc + g.valor, 0);

  const valorColunaExtra = dividas
    .filter((d) => d.coluna === "fazer_extra")
    .reduce((acc, d) => acc + d.valorTotal, 0);

  const saldoLivre = saldoTotal - valorComprometido - totalGastosFisicos;

  const calcularStatusAutomatico = () => {
    if (saldoLivre < 0 || valorColunaExtra > 0) return "vermelho";
    if (saldoLivre < saldoTotal * 0.35) return "amarelo";
    return "verde";
  };

  const statusSemaforo =
    simuladorStatus === "auto" ? calcularStatusAutomatico() : simuladorStatus;

  const valorExtraNecessario =
    saldoLivre < 0
      ? Math.abs(saldoLivre) + valorColunaExtra
      : Math.max(valorColunaExtra, 265.2);

  const gastosCortaveis = EXTRATO_OPEN_FINANCE.filter((item) => item.cortavel);

  const handleMoverDivida = (id, novaColuna) => {
    setDividas((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        return {
          ...d,
          coluna: novaColuna,
          dataPagamento:
            novaColuna === "pago"
              ? new Date().toLocaleDateString("pt-BR")
              : null,
        };
      })
    );
  };

  const handleAdicionarDivida = (nova) => {
    setDividas((prev) => [nova, ...prev]);
  };

  const handleAdicionarMembro = (novoMembro) => {
    setMembrosFamilia((prev) => [...prev, novoMembro]);
  };

  const handleAdicionarGastoFisico = (novoGasto) => {
    setGastosFisicos((prev) => [novoGasto, ...prev]);
  };

  const handleRemoverGastoFisico = (id) => {
    setGastosFisicos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAtualizarUsuario = (dadosAtualizados) => {
    setUsuario(dadosAtualizados);
    setMembrosFamilia((prev) =>
      prev.map((m, idx) =>
        idx === 0 ? { ...m, nome: `${dadosAtualizados.nome} (Você)` } : m
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-200 dark:bg-slate-950 transition-colors">
      <Navbar
        abaAtiva={abaAtiva}
        setAbaAtiva={setAbaAtiva}
        statusSemaforo={statusSemaforo}
        simuladorStatus={simuladorStatus}
        setSimuladorStatus={setSimuladorStatus}
        onAbrirModalSemaforo={() => setModalSemaforoAberto(true)}
        onAbrirModalSql={() => setModalSqlAberto(true)}
        onSair={() => setUsuario(null)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {abaAtiva === "inicio" && (
          <Inicio
            usuario={usuario}
            saldoTotal={saldoTotal}
            valorComprometido={valorComprometido}
            totalGastosFisicos={totalGastosFisicos}
            saldoLivre={saldoLivre}
            valorExtraNecessario={valorExtraNecessario}
            statusSemaforo={statusSemaforo}
            extrato={EXTRATO_OPEN_FINANCE}
            dividas={dividas}
            onAbrirModalSemaforo={() => setModalSemaforoAberto(true)}
            onIrParaKanban={() => setAbaAtiva("kanban")}
          />
        )}

        {abaAtiva === "kanban" && (
          <Kanban
            dividas={dividas}
            onMoverDivida={handleMoverDivida}
            onAdicionarDivida={handleAdicionarDivida}
          />
        )}

        {abaAtiva === "familia" && (
          <Familia
            membros={membrosFamilia}
            onAdicionarMembro={handleAdicionarMembro}
          />
        )}

        {abaAtiva === "fisico" && (
          <DinheiroFisico
            gastosFisicos={gastosFisicos}
            onAdicionarGastoFisico={handleAdicionarGastoFisico}
            onRemoverGastoFisico={handleRemoverGastoFisico}
          />
        )}

        {abaAtiva === "estudos" && (
          <Estudos salarioPadrao={usuario.salarioMensal} />
        )}

        {abaAtiva === "configuracoes" && (
          <Configuracoes
            tema={tema}
            setTema={setTema}
            usuario={usuario}
            onAtualizarUsuario={handleAtualizarUsuario}
          />
        )}
      </main>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-4 px-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-brand-900">MoneyMind</strong> • PI TDS 2B
            (Senac) — Victor, Eduardo, Cauã, Gustavo e Jonathan
          </span>
          <button
            onClick={() => setModalSqlAberto(true)}
            className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline"
          >
            <Database className="w-3.5 h-3.5" /> Ver Modelagem do Banco SQL
          </button>
        </div>
      </footer>

      <SemaforoModal
        aberto={modalSemaforoAberto}
        onFechar={() => setModalSemaforoAberto(false)}
        status={statusSemaforo}
        saldoTotal={saldoTotal}
        valorComprometido={valorComprometido}
        saldoLivre={saldoLivre}
        valorExtraNecessario={valorExtraNecessario}
        gastosCortaveis={gastosCortaveis}
      />

      {modalSqlAberto && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-brand-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-emerald-300" />
                <h3 className="font-extrabold">
                  Modelagem Relacional SQL (database/schema.sql)
                </h3>
              </div>
              <button
                onClick={() => setModalSqlAberto(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5">
              <pre className="bg-slate-900 text-emerald-300 text-xs p-4 rounded-xl overflow-x-auto leading-relaxed">
                {SQL_PREVIEW}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}