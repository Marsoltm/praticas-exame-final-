# PulseVida — Saúde Conectada

Plataforma web acadêmica responsiva para monitoramento de pacientes e organização dos fluxos de profissionais de saúde e administração em Saquarema/RJ, com backend Node.js/Express e persistência em banco MySQL-compatível.

## O que está implementado

| Perfil | Telas e ações |
| :--- | :--- |
| **Paciente** | Cadastro público exclusivo de paciente; login; resumo; registro e histórico pessoal de aferições; solicitação/cancelamento de consultas; status atualizado pela equipe; histórico de atendimentos; manutenção do próprio nome, e-mail, CPF e Cartão SUS. |
| **Profissional de saúde** | Fila de solicitações; confirmação/cancelamento de consulta; visualização de aferições registradas pelos pacientes; registro de atendimento com observações e pressão opcional; atendimento vinculado ao paciente/agendamento. |
| **Administração** | Visão geral sem expor dados clínicos; consulta a usuários e agendamentos; criação controlada de acessos profissionais/administrativos; ativação e desativação de contas; gerenciamento de solicitações; leitura administrativa da pesquisa de satisfação. |
| **Público** | Página institucional, acesso/cadastro, informações das unidades de saúde, orientações gerais de cuidado e pesquisa de satisfação persistida. |

A interface adapta-se a telas pequenas, com navegação compacta, formulários acessíveis e tabelas com rolagem horizontal. Trata-se de uma aplicação web responsiva, não de um aplicativo nativo de loja.

## Acesso direto na Web + Conferência no MySQL (sem rodar localhost)

Você não precisa iniciar servidor local nem criar arquivo `.env` apenas para usar o sistema e consultar o banco em nuvem:

1. **Abra a aplicação na web:** [https://praticas-extensionistas-v.vercel.app](https://praticas-extensionistas-v.vercel.app) e realize os fluxos (cadastro, login, aferições, agendamentos, atendimento médico e administração).
2. **Abra o MySQL no PowerShell (TiDB Cloud — porta `4000`):**

```powershell
chcp 65001
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -h gateway01.sa-east-1.prod.aws.tidbcloud.com -P 4000 -u <USUARIO_TIDB> -p<SENHA_TIDB> -D pulsevida --ssl-mode=REQUIRED --default-character-set=utf8mb4



## Comandos dentro do prompt mysql>:

CREATE DATABASE IF NOT EXISTS pulsevida CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pulsevida;
SHOW TABLES;

SELECT * FROM usuarios;
SELECT * FROM agendamentos;
SELECT * FROM metricas_usuario;
SELECT * FROM atendimentos;

SELECT
  id,
  nome,
  usuario,
  tipo,
  especialidade,
  crm,
  ativo,
  DATE_FORMAT(criado_em, '%d/%m/%Y %H:%i') AS data_horario
FROM usuarios
ORDER BY id;
´´

``
cp .env.example .env
pnpm install --frozen-lockfile
cd backend
pnpm start
´´
``
# Conexão ao MySQL local (porta 3306)
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -h 127.0.0.1 -P 3306 -u root -D pulsevida --default-character-set=utf8mb4 -p