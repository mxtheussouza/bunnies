# M02 — Dashboard

Data: 2026-11-28. Status: **Visão geral do vhost 8A implementada; conclusão aguarda aceite**.

## Objetivo

Apresentar contexto e métricas do vhost da sessão ativa, com origem, instante e
cobertura explícitos. A 8A cobre somente filas visíveis na primeira página da
Management API. Não reúne dados de outros vhosts nem promete totais completos
quando a lista excede 100 filas.

## Fonte e resumo

O main consulta `GET /api/queues/{vhost}` uma vez por atualização, com página 1,
até 100 linhas, ordem por nome e projeção fixa de nome, vhost, prontas, entregues
sem confirmação e consumidores. O transporte reaproveita HTTPS/TLS, prefixo,
limites e validações da 5A. `detailed`, `.` e `..` são recusados antes do I/O.

A contagem usa `total_count`. As somas de cada métrica exigem cobertura de todas
as filas visíveis, pelo menos uma linha e campo presente em cada linha. Inteiros
fora da faixa segura tornam indisponível somente a soma afetada. Com 101 ou mais
filas, a contagem continua visível e as somas ficam indisponíveis por cobertura
parcial. Consumidores corresponde às inscrições nas filas listadas.

O resumo destaca até cinco filas da página consultada com mensagens prontas
acima de zero. Ordena pela métrica decrescente e preserva a ordem recebida nos
empates. A interface identifica a cobertura da métrica e limita o ranking às
filas consultadas.

## Contexto e interface

Visão geral apresenta perfil, ambiente, vhost e estados HTTPS/AMQPS. Exige sessão
ativa, janela em primeiro plano e HTTPS disponível. AMQPS pode estar indisponível
se o contexto do vhost estiver estável. Troca em andamento e fechamento remoto
incerto bloqueiam a leitura. Navegação abre Filas ou Conexões.

O snapshot registra origem `https-management`, instante de conclusão e vhost.
Respostas são validadas contra sessão, geração e vhost antes de aparecer.
O renderer não recebe endpoint, senha, caminho ou resposta HTTP bruta.

## Ciclo de atualização

Ao entrar com contexto elegível, a tela inicia uma leitura. O agendador solicita
outra cinco segundos após cada conclusão, sem sobreposição. O main impõe o mesmo
intervalo mínimo às solicitações da visão geral, incluindo atualizações manuais,
e compartilha a vaga administrativa existente. Leituras `whoami` permanecem
independentes. A consulta pode ser pausada, atualizada manualmente ou cancelada.

Saída da tela, background, suspensão, desconexão ou troca de contexto cancela e
descarta respostas tardias. A tela retém somente o último snapshot do contexto
atual em memória. Falha transitória o marca desatualizado. Perda de autorização
ou mudança de sessão, geração ou vhost remove os dados.

## Requisitos e limites

Este módulo implementa parte de FR-006 e FR-021. A coleta limitada e controlada
implementa parte de FR-022. Acessibilidade e compatibilidade permanecem sujeitas
à revisão do executável; os testes da etapa devem registrar o alvo efetivamente
validado.

Guia/Ajuda canônicos: [guide.json](../10-user-guide/guide.json). Evidências do
gate e da entrega: [Visão geral 8A](../07-testing/overview-8a.md). Contrato:
[roadmap 8A](../05-roadmap/roadmap.md#contrato-8a--visão-geral-do-vhost-e-atualização-limitada).
