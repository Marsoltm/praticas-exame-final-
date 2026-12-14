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
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -h gateway01.sa-east-1.prod.aws.tidbcloud.com -P 4000 -u 2J1akc6etHw1hsG.root -p'NqbYLzxvKszl8o9W' --ssl-mode=REQUIRED pulsevida
--default-character-set=utf8mb4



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

```bash
cp .env.example .env
# Edite DATABASE_URL com as credenciais da sua base MySQL.
# Para criar o primeiro administrador, preencha temporariamente PULSE_BOOTSTRAP_ADMIN_PASSWORD.
pnpm install --frozen-lockfile
cd backend
pnpm start
```http://localhost:3000

Abra ``. A aplicação executa as migrações versionadas automaticamente no início. O comando `pnpm migrate` executa apenas as migrações e fecha a conexão. Nunca coloque a senha de administrador ou credenciais de banco em `README.md`, `package.json`, imagens, comandos salvos, frontend ou no GitHub; `.env` está ignorado pelo Git.
==========
## Execução e Banco de Dados — MySQL Local (Porta 3306)

### 1. Instalar dependências e iniciar o servidor (porta `3000`)

Na raiz do projeto:

```powershell
pnpm install --frozen-lockfile
```

Em seguida, acesse a pasta `backend` e inicie a aplicação:

```powershell
cd backend
pnpm start
```

Após iniciar, a aplicação fica disponível em:

```text
http://localhost:3000
```

### 2. Conectar ao MySQL local (porta `3306`) e conferir os dados

Abra o MySQL local na porta `3306` (ou pelo terminal passando `-P 3306`), informe a senha configurada e execute:

```powershell
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -h 127.0.0.1 -P 3306 -u root -D pulsevida --default-character-set=utf8mb4 -p
```

Dentro do MySQL:

```sql
USE pulsevida;
SHOW TABLES;
SELECT
  id,
  nome,
  usuario,
  email,
  tipo,
  especialidade,
  crm,
  ativo,
  DATE_FORMAT(criado_em, '%d/%m/%Y %H:%i') AS data_horario
FROM usuarios
ORDER BY id;
```

### 3. Padronizar perfis médicos, especialidade e CRM

Se os campos `tipo`, `especialidade` ou `crm` ainda não estiverem preenchidos nas contas médicas, execute:

```sql
UPDATE usuarios
SET tipo = 'medico',
    especialidade = COALESCE(NULLIF(especialidade, ''), 'Cardiologia'),
    crm = COALESCE(NULLIF(crm, ''), 'CRM-RJ 528491')
WHERE usuario = 'pedrosa';

UPDATE usuarios
SET tipo = 'medico',
    especialidade = COALESCE(NULLIF(especialidade, ''), 'Clínica Médica'),
    crm = COALESCE(NULLIF(crm, ''), 'CRM-RJ 529104')
WHERE usuario = 'severo';


UPDATE usuarios
SET tipo = 'medico',
    especialidade = COALESCE(NULLIF(especialidade, ''), 'Clínica Geral'),
    crm = COALESCE(NULLIF(crm, ''), 'CRM-RJ 530112')
WHERE usuario = 'pedro' OR id = 30001;
