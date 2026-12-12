# Ex1 — preparação do banco PulseVida

O banco MySQL gerido do PulseVida recebeu 11 respostas reais e autorizadas do Google Forms. Os registos foram anonimizados e inseridos na tabela `pesquisas`, usando `Anônimo` e os campos `positivo`, `negativo` e `sugestoes`. Contactos e horários de envio ficaram fora da carga.

Em 11/12/2026, uma consulta somente de contagem confirmou 11 registos em `pesquisas`, 1 em `agendamentos` e 7 em `usuarios`. O endpoint de saúde respondeu HTTP 200 e informou que o banco estava conectado. Nenhuma tabela ou registo foi apagado durante a carga.

## Fluxo central preparado para teste

O fluxo recomendado para esta entrega é solicitar uma consulta. O backend tem uma rota autenticada para pacientes que valida especialidade, data, horário e unidade antes de inserir uma solicitação em `agendamentos`. A consulta de agendamentos aplica filtros conforme o perfil autenticado. P01 informou que concluiu a tarefa de marcar uma consulta sem dificuldade.

A agenda de medicamentos já existe, mas guarda os dados no navegador. P02 informou que concluiu uma tarefa usando essa agenda. Isso não testa sincronização com o calendário do smartphone nem armazenamento no banco.

## Situação da confirmação no painel

A carga real, a ligação ao banco e o fluxo de agendamento estão verificados. A rota administrativa de pesquisas exige sessão de administrador. A tentativa de acesso com a conta fornecida para esta verificação foi recusada, por isso a listagem do painel não foi aberta. Nenhum dado foi alterado.

Se o professor exigir uma captura do painel, Ezequias deve repor a palavra-passe da conta e confirmar a contagem no seu próprio acesso autorizado. A palavra-passe partilhada na conversa deve ser substituída. A captura deve mostrar a contagem sem expor respostas individuais.

## Cuidados ao partilhar

Este conjunto regista interesse e opiniões sobre o PulseVida; não contém métricas clínicas e não substitui o teste de usabilidade. As respostas individuais não foram incluídas no pacote do projeto. O CSV anonimizado permanece separado e não deve ser enviado para um repositório público.
