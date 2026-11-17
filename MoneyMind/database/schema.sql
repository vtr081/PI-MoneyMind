CREATE DATABASE IF NOT EXISTS moneymind_pi;
USE moneymind_pi;

-- 1. Tabela de Usuários
CREATE TABLE usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  idade INT,
  email VARCHAR(120) UNIQUE NOT NULL,
  senha_hash VARCHAR(255) NOT NULL,
  salario_mensal DECIMAL(10, 2) NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Conexões Bancárias via Open Finance
CREATE TABLE contas_open_finance (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT NOT NULL,
  instituicao VARCHAR(60) NOT NULL,
  saldo_atual DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  status_consentimento ENUM('ATIVO', 'EXPIRADO', 'REVOGADO') DEFAULT 'ATIVO',
  ultima_sincronizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- 3. Transações Importadas via Open Finance
CREATE TABLE transacoes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  conta_id INT NOT NULL,
  descricao VARCHAR(150) NOT NULL,
  categoria VARCHAR(60) NOT NULL,
  valor DECIMAL(10, 2) NOT NULL,
  tipo ENUM('ENTRADA', 'SAIDA') NOT NULL,
  cortavel BOOLEAN DEFAULT FALSE,
  prioridade_corte ENUM('ALTA', 'MEDIA', 'ESSENCIAL') DEFAULT 'ESSENCIAL',
  data_transacao DATE NOT NULL,
  FOREIGN KEY (conta_id) REFERENCES contas_open_finance(id) ON DELETE CASCADE
);

-- 4. Grupo Familiar (Compartilhamento)
CREATE TABLE grupo_familiar (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome_grupo VARCHAR(80) NOT NULL,
  criado_por INT NOT NULL,
  FOREIGN KEY (criado_por) REFERENCES usuarios(id) ON DELETE CASCADE
);

CREATE TABLE membros_familia (
  id INT PRIMARY KEY AUTO_INCREMENT,
  grupo_id INT NOT NULL,
  nome VARCHAR(100) NOT NULL,
  parentesco VARCHAR(50),
  gasto_mensal DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  FOREIGN KEY (grupo_id) REFERENCES grupo_familiar(id) ON DELETE CASCADE
);

-- 5. Quadro Kanban de Dívidas e Obrigações
CREATE TABLE dividas_kanban (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT NOT NULL,
  titulo VARCHAR(120) NOT NULL,
  categoria VARCHAR(60) NOT NULL,
  coluna ENUM('a_pagar', 'atrasado', 'fazer_extra', 'pago') DEFAULT 'a_pagar',
  valor_base DECIMAL(10, 2) NOT NULL,
  juros_percentual DECIMAL(5, 2) DEFAULT 0.00,
  valor_total DECIMAL(10, 2) NOT NULL,
  prazo_maximo DATE NOT NULL,
  data_pagamento DATE NULL,
  banco_origem VARCHAR(60),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- 6. Gastos em Dinheiro Físico (App Web + Futuro Bot WhatsApp)
CREATE TABLE gastos_dinheiro_fisico (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT NOT NULL,
  descricao VARCHAR(150) NOT NULL,
  categoria VARCHAR(60) NOT NULL,
  valor DECIMAL(10, 2) NOT NULL,
  origem ENUM('APP_WEB', 'WHATSAPP_BOT') DEFAULT 'APP_WEB',
  data_registro DATE NOT NULL,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);
