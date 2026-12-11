# População da Base de Dados e Preparação para Teste Real — PulseVida

- **Disciplina:** Práticas Extensionistas V (PEI V — 2026/2)
- **Atividade:** Recuperação Individual P2 — Preparação da Base de Dados e Funcionalidade Central
- **Responsável:** Esequias Ferraz de Andrade (Matrícula: 202412524)
- **Aplicação em Produção:** https://praticas-extensionistas-v.vercel.app
- **Banco de Dados:** TiDB Cloud (`pulsevida` — compatível com MySQL 8.0)
- **Data de Execução e Validação:** 11/12/2026

---

## 1. Objetivo

Preparar o ambiente de produção do sistema **PulseVida** com uma massa de dados realista, coerente com o domínio de acompanhamento de hipertensão arterial em Saquarema/RJ, limpando registros fictícios anteriores e validando a persistência ponta a ponta entre a interface web e o banco de dados em nuvem (TiDB Cloud) para a condução dos testes reais com usuários.

---

## 2. Procedimentos Executados

1. **Saneamento da Base:** Remoção de registros de testes anteriores nas tabelas `metricas_usuario`, `atendimentos`, `agendamentos`, `chamados_emergencia`, `sessoes` e exclusão de usuários de teste genéricos em `usuarios`, preservando a conta administrativa (`Admin`) e os médicos previamente cadastrados.
2. **Cadastro de Perfis via Interface Web:** Criação e validação de médicos especialistas, agentes comunitários de saúde (ACS) e 6 pacientes hipertensos diretamente pela aplicação (`https://praticas-extensionistas-v.vercel.app`), garantindo geração válida de `senha_hash` (`scrypt`) e persistência real no banco `pulsevida`.
3. **Registro de Métricas Clínicas e Medicações:** Inserção de aferições de pressão arterial (sistólica/diastólica), frequência cardíaca (bpm), estado relatado e esquema medicamentoso com dosagens na tabela `metricas_usuario`.
4. **Solicitação de Agendamentos:** Criação de 6 solicitações de consulta na tabela `agendamentos` vinculadas aos pacientes hipertensos, médicos especialistas e unidades hospitalares de Saquarema.
5. **Auditoria no Banco de Dados:** Conferência direta via cliente MySQL (`mysql.exe`) conectado ao cluster TiDB Cloud (`gateway01.sa-east-1.prod.aws.tidbcloud.com`, porta `4000`).

---

## 3. Contas Cadastradas para Teste Real

### 3.1. Administração

| ID | Nome | Usuário | E-mail | Perfil | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2 | Admin | `admin` | `admin@admin.com` | `administrador` | Ativo |

### 3.2. Médicos (Especialidades Voltadas à Hipertensão e Risco Cardiovascular)

| ID | Nome | Usuário | E-mail | Senha de Teste | Perfil | Especialidade | CRM |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 30001 | Dr. Pedro Paulo | `pedro` | `pedro@gmail.com` | `ordep54321` | `medico` | Clínica Geral | CRM-RJ 530112 |
| 2150001 | Dra. Simone Almeida Couto | `almeida` | `almeida@gmail.com` | `emla@54321` | `medico` | Clínica Geral | CRM-RJ 530420 |
| 2180002 | Dr. Mario Sergio | `mario` | `mario@gmail.com` | `mario@123456` | `medico` | Cirurgião Cardiologista | CRM-RJ 123456 |
| 2210001 | Dr. Lara Clara | `lara` | `lara@gmail.com` | `aral@54321` | `medico` | Cardiologista | CRM-SP 654321 |
| 6360001 | Dra. Helena Vasconcelos | `helena.cardio` | `helena.vasconcelos@gmail.com` | `Medico@123` | `medico` | Cardiologia e Hipertensão Arterial | CRM-RJ 541208 |
| 6360002 | Dra. Camila Tavares | `camila.clinica` | `camila.tavares@gmail.com` | `Medico@456` | `medico` | Clínica Médica / Risco Cardiovascular | CRM-RJ 544771 |
| 6360003 | Dr. Ricardo Nogueira | `ricardo.nefro` | `ricardo.nogueira@gmail.com` | `Medico@789` | `paciente` *(ajustável para `medico` no painel admin)* | Nefrologia e Hipertensão Secundária | CRM-RJ 538914 |

### 3.3. Agentes Comunitários de Saúde (ACS)

> **Nota técnica:** Como o campo `tipo` da tabela `usuarios` aceita os valores `paciente`, `medico` e `administrador`, os agentes comunitários de saúde foram cadastrados com perfil `paciente` e identificados nominalmente por unidade da Estratégia Saúde da Família (ESF).

| ID | Nome | Usuário | E-mail | Senha de Teste | Perfil no Sistema | Unidade / Área |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 6360004 | Fernanda Souza (ACS - ESF Bacaxá) | `fernanda.acs` | `fernanda.acs@gmail.com` | `Agente@543` | `paciente` | ESF Bacaxá |
| 6360005 | Marcos Vinicius Oliveira (ACS - ESF Centro) | `marcos.acs` | `marcos.acs@gmail.com` | `Agente@613` | `paciente` | ESF Centro |

### 3.4. Pacientes Hipertensos e Esquema Medicamentoso

| ID | Nome | Usuário | E-mail | Senha de Teste | Medicação e Dosagem |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 6360006 | Maria Aparecida Santos | `maria.santos` | `maria.santos@gmail.com` | `Maria@6754` | Losartana Potássica 50 mg (12/12h) + Hidroclorotiazida 25 mg (manhã) |
| 6360007 | José Carlos Ferreira | `jose.ferreira` | `jose.ferreira@gmail.com` | `Jose@76548` | Enalapril 10 mg (manhã/noite) + Anlodipino 5 mg (manhã) |
| 6360008 | Antônia Ribeiro Lima | `antonia.lima` | `antonia.lima@gmail.com` | `Antoni@586` | Valsartana 160 mg (1x/dia) + Atenolol 50 mg (manhã) |
| 6360009 | Sebastião Almeida Costa | `sebastiao.costa` | `sebastiao.costa@gmail.com` | `costa@5096` | Olmesartana Medoxomila 20 mg (manhã) + Indapamida 1,5 mg (manhã) |
| 6360010 | Tereza Cristina Mendes | `tereza.mendes` | `tereza.mendes@gmail.com` | `Mendes@541` | Captopril 25 mg (8/8h) + Espironolactona 25 mg (almoço) |
| 6360011 | Manoel Messias Rocha | `manoel.rocha` | `manoel.rocha@gmail.com` | `rocha@3251` | Ramipril 5 mg (manhã) + Hidroclorotiazida 12,5 mg (manhã) |

---

## 4. Registros Clínicos Populados no Banco (`pulsevida`)

### 4.1. Métricas de Pressão Arterial e Frequência Cardíaca (`metricas_usuario`)

| ID Métrica | Paciente (`usuario_id`) | Pressão Arterial (mmHg) | Frequência Cardíaca | Status | Observações / Esquema Medicamentoso | Data/Hora |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 270001 | Maria Aparecida Santos (`6360006`) | 150/90 | 85 bpm | Atenção | Losartana Potássica 50 mg (12/12h) + Hidroclorotiazida 25 mg (manhã) | 2026-12-11 19:12:32 |
| 270002 | José Carlos Ferreira (`6360007`) | 130/70 | 75 bpm | Estável | Enalapril 10 mg (manhã/noite) + Anlodipino 5 mg (manhã) | 2026-12-11 19:22:04 |
| 300001 | Antônia Ribeiro Lima (`6360008`) | 170/110 | 90 bpm | Atenção | Valsartana 160 mg (1x/dia) + Atenolol 50 mg (manhã) | 2026-12-11 19:30:05 |
| 300002 | Sebastião Almeida Costa (`6360009`) | 120/80 | 80 bpm | Estável | Olmesartana Medoxomila 20 mg (manhã) + Indapamida 1,5 mg (manhã) | 2026-12-11 19:38:21 |
| 300003 | Tereza Cristina Mendes (`6360010`) | 120/60 | 70 bpm | Não estou me sentindo bem | Captopril 25 mg (8/8h) + Espironolactona 25 mg (almoço) | 2026-12-11 19:44:23 |
| 330001 | Manoel Messias Rocha (`6360011`) | 160/90 | 90 bpm | Atenção | Espironolactona 25 mg | 2026-12-11 20:05:58 |

### 4.2. Agendamentos Registrados (`agendamentos`)

| ID Agendamento | Paciente (`paciente_id`) | Especialidade | Médico Solicitado | Data | Horário | Unidade Hospitalar | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 210001 | Maria Aparecida Santos (`6360006`) | Risco Cardiovascular | Dra. Camila Tavares | 2026-12-23 | 15:30:00 | Hospital Municipal Porphirio Nunes de Azeredo (Bacaxá) | Solicitado |
| 210002 | José Carlos Ferreira (`6360007`) | Nefrologia e Hipertensão Secundária | Dr. Ricardo Nogueira | 2027-01-25 | 16:40:00 | Hospital Estadual dos Lagos (Barreira) | Solicitado |
| 240001 | Antônia Ribeiro Lima (`6360008`) | Cardiologia e Hipertensão Arterial | Dra. Helena Vasconcelos | 2026-12-13 | 07:30:00 | Hospital Municipal Porphirio Nunes de Azeredo (Bacaxá) | Solicitado |
| 240002 | Sebastião Almeida Costa (`6360009`) | Cardiologista | Dr. Mario Sergio | 2027-01-05 | 13:30:00 | Hospital Municipal Porphirio Nunes de Azeredo (Bacaxá) | Solicitado |
| 270001 | Tereza Cristina Mendes (`6360010`) | Clínica Geral | Dra. Simone Almeida Couto | 2027-01-20 | 12:30:00 | Hospital Municipal Nossa Senhora de Nazareth (Verde Vale) | Solicitado |
| 270002 | Manoel Messias Rocha (`6360011`) | Cardiologista | Dr. Lara Clara | 2026-12-15 | 07:30:00 | Hospital Municipal Porphirio Nunes de Azeredo (Bacaxá) | Solicitado |

---

## 5. Evidência de Persistência no MySQL (TiDB Cloud)

Consulta de verificação executada diretamente no banco `pulsevida`:

```sql
SELECT m.id, u.nome, u.tipo, m.sistolica, m.diastolica, m.batimento, m.status, m.observacoes
FROM metricas_usuario m
JOIN usuarios u ON u.id = m.usuario_id
ORDER BY m.id;