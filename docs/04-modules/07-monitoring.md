# M07 — Monitoring

Data: 2026-11-28. Status: **atualização limitada da Visão geral 8A implementada; conclusão aguarda aceite**.

## Responsabilidades

M07 deriva e valida o resumo de filas no main, reserva a única vaga de leitura
administrativa já existente, aplica a cadência mínima por sessão e valida o
contexto antes e depois da rede. O renderer agenda a atualização enquanto a tela
está ativa e visível, apresenta estados e cancela ao sair ou perder foreground.

Não há persistência de métricas, série temporal, gráfico ou alerta. A resposta
contém apenas contagem, cobertura, somas válidas, até cinco filas prioritárias e
metadados de escopo/origem/instante.

## Estados e ciclo de vida

Há uma leitura imediata na entrada elegível. A próxima tentativa é programada
cinco segundos após a conclusão. Nenhuma leitura se sobrepõe a outra. Pedidos
manuais também obedecem à cota; a tela pode receber `BUSY` quando outra operação
administrativa usa a vaga. Falhas transitórias aguardam a próxima cadência.

Recusas de autenticação/permissão, vhost ausente, TLS, redirecionamento, limite e
resposta incompatível interrompem a repetição automática até ação manual ou novo
contexto elegível. O último resultado permanece marcado como desatualizado durante
falhas transitórias do mesmo contexto. Perder autorização ou mudar sessão, geração
ou vhost limpa o snapshot.

Background, suspensão, desconexão, reload e saída da tela cancelam o trabalho e
descartam resultados tardios. O serviço rejeita contexto incerto de troca de
vhost mesmo que HTTPS continue disponível.

## Dependências e evidências

M07 fornece `QueueOverviewData` ao M02 sem importar componentes da interface.
Reutiliza Management HTTPS da 5A e contexto de sessão 4B.2. O contrato e as
limitações estão no [roadmap 8A](../05-roadmap/roadmap.md#contrato-8a--visão-geral-do-vhost-e-atualização-limitada).
Resultados do gate e validações entram em [evidências 8A](../07-testing/overview-8a.md).
