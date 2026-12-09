# PulseVida — Saúde Conectada

Plataforma web acadêmica responsiva para acompanhamento de pacientes com hipertensão, organização de consultas e registro de atendimentos clínicos nas unidades de saúde de Saquarema.

---

## Equipe e Papéis

* **Thiago Marsol Almeida Baiao** (`202323232`) — Gerência do projeto e integração
* **Gabriel Macedo Guimarães** (`202412118`) — Desenvolvimento da aplicação e funcionalidades
* **Esequias Ferraz de Andrade** (`202412524`) — Organização do repositório e documentação
* **Sandro Brandão Rodrigues Junior** (`202423000`) — Documentação e apoio ao projeto

---

## Arquitetura e Tecnologias

* **Front-end:** HTML5, CSS3 e JavaScript (interface responsiva para desktop e dispositivos móveis)
* **Back-end:** Node.js (v22+) e Express (`backend/server.js`)
* **Banco de Dados:** MySQL / TiDB Cloud (compatível com MySQL 8.0+)
* **Segurança e Autenticação:** Derivação de senhas com `scrypt` + sal aleatório e sessões baseadas em tokens com hash `SHA-256`
* **Documentação Técnica:** [Modelagem, DER, Diagrama de Classes e Casos de Uso](docs/MODELAGEM_E_ARQUITETURA.md)

---

## Funcionalidades por Perfil

| Perfil | Funcionalidades Principais |
| :--- | :--- |
| **Público** | Página institucional, informações das unidades de saúde, orientações gerais de cuidado, cadastro de paciente e pesquisa de satisfação. |
| **Paciente** | Login, painel resumo, registro e histórico pessoal de aferições de pressão arterial, solicitação/cancelamento de consultas, acompanhamento de status, histórico de atendimentos e atualização de dados cadastrais (nome, e-mail, CPF e Cartão SUS). |
| **Profissional de Saúde (`medico`)** | Visualização da fila de solicitações e consultas, confirmação/cancelamento de agendamentos, consulta às aferições dos pacientes e registro de atendimentos clínicos vinculados ao agendamento. |
| **Administrador (`administrador`)** | Visão administrativa sem exposição de dados clínicos sensíveis, listagem de usuários, criação controlada de contas profissionais/administrativas, ativação/desativação de contas e consulta às pesquisas de satisfação. |

---

## Estrutura do Repositório

```text
├── backend/
│   ├── migrations/          # Scripts SQL versionados (ex.: 001_initial.sql)
│   ├── index.js             # Ponto de entrada para ambiente serverless (Vercel)
│   └── server.js            # Servidor Express, autenticação e rotas da API
├── docs/
│   └── MODELAGEM_E_ARQUITETURA.md  # DER, Diagrama de Classes, Casos de Uso e Fluxo Lógico
├── frontend/
│   └── public/              # Telas HTML, estilos CSS e scripts client-side
├── .env.example             # Modelo de variáveis de ambiente (sem credenciais)
├── package.json             # Dependências e scripts do projeto
├── netlify.toml             # Configuração de deploy do front-end
└── vercel.json              # Configuração de deploy da API
