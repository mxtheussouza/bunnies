# Evidências 8A — Visão geral do vhost

Data: 2026-11-28. Status: conclusão aprovada; commit local autorizado.

## Gate da fonte e da agregação

O harness carregou o adapter Management e o agregador de produção em brokers
RabbitMQ oficiais de nó único, arm64. As imagens foram fixadas pelos digests
registrados em `tools/testing/rabbitmq-real.cjs`.

| Broker | Verificações | Resultado | Cleanup |
| --- | ---: | --- | --- |
| RabbitMQ 4.4.0 | 7 | Passou | Confirmado |
| RabbitMQ 4.3.6 | 7 | Passou | Confirmado |

O gate validou TLS e versão, resposta de uma fila, projeção da primeira página,
vhosts com zero e 100 filas, stats desativadas, 101 filas com cobertura parcial,
backlog maior fora da primeira página, empate no ranking, homônimos em vhosts,
vhost com `%` literal, recusa de `.`/`..`/`detailed`, negação de acesso e ausência
de consumidores após a limpeza. As 14 verificações totais incluem a prontidão
do broker em cada versão.

Na configuração isolada do harness, métricas administrativas passaram a estar
disponíveis após o ciclo real de coleta. Por isso o harness aguarda 5,5 segundos
antes dos primeiros snapshots e após publicar mensagens da fixture. Nenhuma
configuração de broker externo foi alterada.

Com 101 filas, a API retornou as 100 primeiras por nome. A fila fora da página
tinha backlog de 50, superior ao empate de 7 na página consultada. O ranking da
função de produção permaneceu limitado às duas filas empatadas dentro da página.
Consulta com `disable_stats=true&enable_queue_totals=true` retornou prontas e
entregues sem confirmação, mas omitiu consumidores. O agregador preservou essa
métrica como indisponível.

A primeira rodada falhou porque consultou antes do ciclo de métricas e porque o
harness carregou somente o adapter 5A, sem a exportação do agregador. O harness
foi corrigido, o adapter preparado para o gate passou a carregar ambos e as duas
versões foram repetidas até aprovação. Resultados JSON por versão e combinado
ficam em `out/overview-gate-8a-*-results.json` no ambiente de execução.

## Integração e pacote final

`npm run check` passou com **339 testes em 44 arquivos**, os seis testes Node do
patch, typecheck, lint, Prettier e `docs:check`. `npm run package` gerou o
executável para macOS arm64. Os **14 smokes sequenciais** passaram no mesmo ASAR,
incluindo os fluxos base/Ajuda/segurança, perfis, HTTPS, AMQPS, sessões, consultas
administrativas, troca de vhost, filas, declarações, purge, exchanges, bindings e
publicação.

O smoke base verificou a tela sem sessão, navegação por teclado, estado de
indisponibilidade, temas e zoom 200%, sem overflow horizontal. A captura
`out/ui-8a-overview-light.png` foi revisada, assim como
`out/ui-8a-overview-zoom200.png`. Na matriz do executável, passaram **33 checks
em cada versão** (66 no total), incluindo leitura real da Visão geral conectada
com fonte HTTPS, zero explícito e estado vazio, preservação de sessão,
permissões, TLS, troca de vhost, cancelamento/recuperação e encerramento. O
harness removeu os brokers, redes e recursos próprios ao terminar; imagens
permanecem em cache. Não havia containers ou redes com label `bunnies.test` após
o cleanup.

O ASAR final tem SHA-256
`9f0342eca41b95b9255bf4da42982645a787542788c71a2cc93cc878a68bc238` e 1.156.960
bytes. A leitura de Visão geral foi adicionada à ponte como método específico;
nenhum caminho, URL, cabeçalho, senha ou corpo HTTP bruto chega ao renderer.

## Limites

Validado somente em macOS arm64 e RabbitMQ 4.4.0/4.3.6 de nó único. O teste de
zoom e os testes automatizados não substituem revisão manual em Windows/Linux,
macOS x64, tecnologias assistivas, menus/controles nativos ou release. Cluster/HA,
gráficos, histórico, alertas e métricas globais permanecem fora deste recorte.

## Limites

Validado até aqui somente em macOS arm64 e brokers de nó único RabbitMQ 4.4.0 e
4.3.6. O gate não homologa cluster/HA, outras plataformas/arquiteturas, assistivas,
providers, releases ou o pacote final do produto.
