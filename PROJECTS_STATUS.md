# Bunnies — histórico vivo do projeto

Atualizado em: 2026-11-28.

## Estado atual

- Branch: `main`.
- Última entrega aprovada: **8A — Visão geral do vhost e atualização limitada**.
- Aprovação mais recente: “Aprovo” aceitou a conclusão da 8A e autorizou o commit local `feat(dashboard): add vhost overview` em 2026-11-28.
- Última entrega registrada: `feat(dashboard): add vhost overview` em `main`; hash verificável por `git log -1`.
- Task atual: **8A — concluída e aprovada; commit local autorizado**.
- Próxima ação: aguardar instrução do proprietário; sem push ou próxima etapa autorizados.

## Tarefas concluídas

| Etapa | Entrega | Registro |
| --- | --- | --- |
| 0 | Auditoria somente de leitura | docs/01-audit |
| 1A | Registro da auditoria/governança | c292b35 |
| 1B | Arquitetura, sete ADRs, requisitos/MVP | 97cd313 |
| 2A | Fundação de desenvolvimento | 27e4f95 |
| 2B | Fronteira Electron segura | a550731 |
| 3A | Design/navegação aprovados | c215004 |
| 3B | Shell, temas e interface base | eb535d7 |
| 4A.1 | CRUD local, JSON limitado/atômico, IPC e senha em memória | Conclusão/commit aprovados; fe4a252 |
| DOC.1 | Histórico vivo, guia do usuário e Ajuda offline | Concluída/aprovada; 66183f7 |
| 4A.2A | CA por perfil, JSON v2/backup v1 e teste explícito HTTPS | Concluída/aprovada; 966b4a2 |
| 4A.2B | Teste AMQPS/vhost, cancelamento e verificação real 4.4.0/4.3.6 | Concluída/aprovada; ea116de |
| 4A.2C | Sessão única, estados independentes, recuperação limitada e ADR-0008 A | Concluída/aprovada; aba792d |
| 4B.1 | Versões informadas, vhosts visíveis limitados, cancelamento e ADR-0009 A | Concluída/aprovada em `4a35424` |
| 4B.2 | Seleção temporária de vhost com fechamento confirmado e bloqueio em estado remoto incerto | Concluída/aprovada em `43113eb`, integrada à `main` em `2f1f6cc` |
| 5A | Listagem paginada, busca literal e detalhe de filas no vhost ativo | Concluída, aprovada e registrada em 2026-11-19 |
| 5B | Declaração de filas classic e quorum e conferência das propriedades | Concluída, aprovada e registrada em 2026-11-20 |
| 5C.1 | Purge de filas classic/quorum com confirmação nativa e revalidação | Concluída, aprovada e registrada em 2026-11-20 |
| 6A | Listagem, detalhe de exchanges e bindings por direção no vhost ativo | Concluída, aprovada e registrada em 2026-11-20 |
| 6B | Declaração e conferência dos quatro tipos básicos de exchange | Concluída, aprovada e registrada em 2026-11-20 |
| 6C | Gate isolado e decisão de manter exclusão de exchanges indisponível | Aprovados e registrados em 2026-11-20 |
| 6D | Criação e conferência de bindings para fila ou exchange | Aprovada e registrada em 2026-11-21 |
| 6E | Gate isolado e decisão de manter remoção de bindings indisponível | Aprovados e registrados em 2026-11-21 |
| 7A | Publicação AMQPS de Texto/JSON, confirmações, retorno e cancelamento da espera | Concluída, aprovada e registrada em 2027-01-28 |
| 8A | Visão geral do vhost e atualização limitada | Concluída, aprovada e registrada em 2026-11-28 |

## Entrega DOC.1 aprovada

- Histórico vivo com tarefas, decisões, pendências e testes; regras de leitura e
  atualização obrigatórias no AGENTS central.
- Guia PT-BR com 11 tópicos e todos os oito campos atuais do formulário, ações,
  menus, exemplos e solução de problemas; link no README.
- Ajuda offline no aplicativo com a mesma fonte, índice acessível e foco/rolagem.
- Gerador/check de documentação, 133 testes aprovados, package/smokes e revisão visual.

## Pendências e decisões

- 4A.2C, 4B.1 e 4B.2 concluídas e aprovadas. O gate da 5A identificou
  colisão da rota para o vhost `detailed`. A criação (5B) foi concluída.
  Purge (5C.1) foi concluído. Exclusão condicional exige solução no
  broker que aplique as condições ao alvo vigente.
- Mudança da barra de título macOS foi registrada pelo proprietário em 9401448;
  preservar e revalidar no próximo pacote. Não integra o pacote/testes da 4A.2A.
- Atualizar este arquivo a cada Task/fase/alteração, mantendo histórico de decisões,
  testes realmente executados e pendências. Não incluir credenciais ou dados pessoais.
- Preservar stack, identidade e isolamento; amqplib 2.2.0 instalado
  sob contrato aprovado; sem outro pacote novo, transitiva ou atualização alheia.
- Senha persistente segue desligada em todos os alvos: provider real e gates sem prova.
- Revisão manual dos diálogos/seletores nativos, leitores de tela e outros SOs/CPUs
  pendente. Testes reais HTTPS/AMQPS passaram em RabbitMQ 4.4.0/4.3.6 de nó único;
  cluster/HA, demais funcionalidades/plataformas e releases não homologados. Sem push autorizado.

## Testes executados

4A.1: `npm run check` passou com **130 testes em 17 arquivos**, typecheck, lint e
formatação. `npm run package`, `npm run smoke:package` e
`node tools/testing/profiles.cjs` passaram em macOS 27.0.1 arm64.
ASAR apresentado: `f5085b0648745ed5285bdc1eb4a6285a4b5818c04d108d0852d49b0c45fa9acb`.
DOC.1: `npm run check` passou com **133 testes em 18 arquivos**, typecheck, lint,
formatação e `docs:check`; package, smoke de Ajuda/segurança e smoke de perfis
passaram em macOS arm64. Checagem negativa de guia divergente passou em cópia temporária.

4A.2A: `npm run check` passou com **166 testes/24 arquivos**, typecheck/lint,
formatação e docs:check. Package e três smokes sequenciais (base/Ajuda/segurança,
perfis e HTTPS) passaram em macOS arm64. TLS real de fixture Node isolada, sem
RabbitMQ. Artefato/capturas revisados; guia/Ajuda agora têm 12 tópicos e 11 campos.
[Resultados, critérios e limitações](docs/07-testing/https-4a2a.md).

4A.2B: check passou com **216 testes/27 arquivos**, typecheck/lint/format/docs:check;
package e quatro smokes sequenciais passaram em macOS arm64. AMQPS Node TLS com
handshake roteirizado, DNS/IP, cancelamento/prazo/close/invalidação/reload/quit,
sem canal/sessão. Guia/Ajuda têm 13 tópicos e 12 campos.
[Evidências e limites 4A.2B](docs/07-testing/amqps-4a2b.md). Complemento autorizado
pelo pedido de teste real: 20 verificações em cada RabbitMQ 4.4.0/4.3.6 passaram
no mesmo executável, com TLS/HTTPS/AMQPS, recusas, cancelamento/deadline e cleanup.
As 40 verificações do harness são separadas dos 216 testes da suíte.

4A.2C, gate inicial histórico: npm run check passou novamente (216 testes/27 arquivos, typecheck/lint/
formatação/docs:check). Gate manual de lifecycle **reprovou**: onze cenários,
seis processos filhos com saída anormal antes do modelo público. Todos os sockets
de fixture/filhos/CA limpos; sem novo pacote/smoke/broker real ou sessão disponível.
[Evidências e decisão pendente](docs/07-testing/sessions-4a2c.md).

Resultado vigente 4A.2C: **237 testes/31 arquivos + seis Node**, gate corrigido de
30 cenários, instalação limpa, package/cinco smokes e **54 checks reais** passaram.
Guia/Ajuda sincronizados e artefato final revisado; conclusão/commit aprovados.
[Evidências finais](docs/07-testing/sessions-4a2c.md).

8A: gate pré-UI aprovado em 7 verificações por RabbitMQ 4.4.0/4.3.6; check
final **339 testes/44 arquivos + seis testes Node**, package macOS arm64, 14
smokes sequenciais e **66 verificações reais** (33 por versão) passaram no ASAR
final. Guia/Ajuda e documentação especializada sincronizados; cleanup dos brokers
isolados confirmado. [Evidências 8A e limites](docs/07-testing/overview-8a.md).
Conclusão e commit local aprovados; sem push ou autorização da próxima etapa.

## Histórico de atividades

### 2026-11-28 — T-8A-RETOMADA-E-GATE-FINAL

- Retomada após “Continue de onde parou” e os aceites “Aprovo”. Reconsultados
  AGENTS, PROJECTS, avaliação tecnológica, roadmap, estado atual e progresso.
  Branch `main`, HEAD `2171a80`; alterações locais da 8A preservadas.
- Escopo autorizado permanece a implementação da 8A. Gate pré-UI já aprovado
  em duas versões, mas recebeu depois um cenário adicional de filas homônimas;
  repetir o gate antes de considerar esse resultado final. Sem conclusão/commit,
  push ou Etapa 5.

### 2027-01-28 — T-8A-PREPARACAO

- “Continue” iniciou a preparação do próximo contrato após a conclusão
  aprovada da 7A. Retomada em `main` com HEAD `2171a80`, árvore limpa e
  um commit local à frente de `origin/main`. O escopo da Task é documental.
- Consultados AGENTS, avaliação tecnológica, estado, roadmap, progresso,
  requisitos, mockup de Visão geral, adapter 5A e fontes do RabbitMQ.
  A execução da nova etapa depende do aceite do contrato.
- A proposta registra seis decisões e seis critérios. Usa a primeira
  página de 100 filas, somas condicionadas à cobertura, até cinco
  filas prioritárias e intervalo mínimo de 5 s após cada leitura.
  O gate proposto usa RabbitMQ 4.4.0 e 4.3.6 isolados.
- Passaram `npm run docs:check` e `git diff --check`. Conferidos
  cinco documentos, cinco referências locais e os IDs do contrato.
  Guia/Ajuda seguem sincronizados com a 7A. A execução funcional e o
  gate aguardam aceite do proprietário.

### 2027-01-28 — T-8A-AUTORIZACAO-E-PREPARACAO-DO-GATE

- “Aprovo” aceitou executar o contrato 8A, incluindo gate real pré-UI nas
  versões fixadas, integração condicionada ao resultado, verificações locais/
  isoladas e atualização documental/Guia/Ajuda conforme comportamento entregue.
  Conclusão e commit continuam sujeitos a aceite próprio.
- Retomada em `main`, HEAD `2171a80`, com os cinco documentos da proposta ainda
  modificados. Docker 29.8.0 ativo; foram observados recursos de outro projeto
  em execução, sem interferência. Nenhum teste funcional 8A executado ainda.
- Atualizados os resumos de estado e anotado o aceite no contrato. Próxima ação:
  estender o harness isolado para os casos da visão geral e rodar o gate em
  sequência. Recursos fora das labels do harness não serão tocados.

### 2027-01-28 — T-8A-GATE-APROVADO

- Gate real passou **7 verificações em cada versão** RabbitMQ 4.4.0 e 4.3.6,
  arm64, em brokers de nó único com imagens oficiais fixadas por digest.
  Incluiu vhosts com 0, 1, 100 e 101 filas, nomes homônimos e `%` literal,
  projeção limitada, métricas/coleta, ausência de consumidores quando stats
  estão desativadas, backlog maior fora da página e ranking limitado à primeira.
- Parser e agregador de produção foram compilados/carregados pelo harness.
  A coleta real exigiu aguardar o ciclo de estatísticas do broker; o harness
  espera 5,5 s antes dos primeiros snapshots e após a publicação da fixture.
  O gate mede a lista reduzida sem configurar o broker-alvo.
- Primeira rodada falhou por não aguardar o ciclo de métricas e por o harness
  reusar o adapter 5A sem a função agregadora; ambos os pontos foram corrigidos
  e o gate completo repetido com sucesso. Os resultados completos estão em
  `out/overview-gate-8a-results.json` e resultados por versão.
- Cleanup confirmado em ambas as versões, sem containers/redes do harness
  restantes. O servidor usa configuração efêmera com `management.enable_queue_totals`;
  nenhum recurso ou configuração de broker externo foi alterado.
- Gate aprovado conforme 8A-01–04 para a fonte/agregação. IPC, lifecycle,
  interface, guia, acessibilidade e matriz do executável ainda não concluídos.
  Próxima ação: integração da funcionalidade e validações locais.

### 2027-01-28 — T-7A-ACEITE-E-REGISTRO

- “Aprovo” aceitou a conclusão e o commit local
  `feat(messages): add confirmed AMQPS publishing`. Retomada em
  `main`, com pai `967b47e` e index vazio.
- Os 41 caminhos e o ASAR conferiram por hash com
  `out/7a-final-review.json`. Conferidos os resultados anteriores
  do gate, da matriz e dos 14 smokes. A Task cobre a sincronização
  do aceite em seis documentos e o registro local da entrega.
- `npm run docs:check` e `git diff --check` passaram. Conferidas 23
  referências locais e os hashes dos 35 arquivos fora da sincronização
  do aceite. Os testes funcionais foram executados na revisão da 7A.
- Registro coeso autorizado com pai `967b47e` na branch `main`.
  O identificador deste commit pode ser consultado no histórico Git.
- A homologação nos demais alvos, em cluster e para release segue
  pendente. A próxima etapa exige solicitação e contrato próprios.

### 2027-01-28 — T-7A-RESULTADO-PARA-REVISAO

- Gate final passou 28 grupos. Check com 327 testes em 42 arquivos
  e seis Node, package e 14 smokes passaram em macOS arm64.
- O smoke de publicação passou oito grupos. A matriz do pacote
  passou nove grupos por versão, 18 total. Os cenários de produção
  usaram um perfil de teste no broker isolado. Foco, confirmação,
  descarte e capturas a 200% conferidos. Zero tráfego externo do
  renderer e limpeza do harness verificada.
- ASAR `1fbc115b541096085a41e6f55bdf6e40e58928b821bd0b9c26c47d8df2081e46`,
  1.137.245 bytes, 15 entradas, ponte de 41 métodos e Guia/Ajuda de 22
  tópicos. [Evidências](docs/07-testing/publishing-7a.md).
- Conferidos 41 caminhos do recorte e 21 referências locais. O
  registro de verificação da entrega está em `out/7a-final-review.json`.
- Outras plataformas, cluster/HA, tecnologias assistivas e release
  seguem pendentes. Apresentar para aceite da conclusão e do commit.

### 2027-01-28 — T-7A-EXECUCAO

- “Aprovo” aceitou executar 7A-D01–06 e 7A-01–07, começando pelo gate
  predefinido nas duas versões. A integração depende desse resultado.
- Retomada em `main`, HEAD `967b47e`, com os cinco documentos da
  proposta. O daemon do Docker Desktop inicialmente não respondia.
  Iniciada a aplicação Docker Desktop para provisionar o ambiente.
- Docker 29.8.0 disponível com os digests oficiais em cache. Primeira
  rodada passou 13 grupos por versão com limpeza. A rodada que adicionou
  alarme de memória passou os mesmos 13 e falhou em observar o bloqueio
  após o encerramento do canal anterior, nas duas versões. A fixture
  foi ajustada para publicar enquanto o alarme estiver ativo e testar
  a recusa de outro envio após a notificação. Integração aguarda o gate.
- Quatro testes focados do adapter passaram, incluindo pressão de buffer
  e falha genérica de canal. O primeiro check completo interrompeu no
  lint do harness por referências a AbortController/Signal. Uso de
  globalThis ajustado para repetir a verificação.
- Gate completo passou 28 grupos, 14 por versão, incluindo bloqueio
  conhecido e liberação após alarme real. Limpeza completa nas duas.
  O check do adapter passou 324 testes e seis Node, antes da integração.

### 2027-01-28 — T-7A-INTEGRACAO-E-PACOTE

- Integração cobre autoridade no main, dois métodos IPC, publicador,
  revisão contextual em produção, descarte/resultado e Guia/Ajuda.
  Check inicial integrado passou 327 testes e seis Node. O package
  macOS arm64 foi gerado.
- No smoke inicial, a navegação do detalhe preencheu a exchange exata.
  A checagem de formulário parou ao localizar o seletor de formato.
  Rótulos acessíveis dos selects foram explicitados. Adicionado o
  estado de fechamento não confirmado após 1 s, preservando o bloqueio
  de novo canal até liberação. Repetir gate, check e package antes dos
  smokes e da matriz final.
- Gate repetido com 28 grupos aprovados após a implementação do estado
  de fechamento pendente. Check com 327 e seis Node passou. O mesmo ASAR
  está em verificação no pacote. Os primeiros ensaios encontraram
  esperas de preenchimento/foco no harness novo e expectativas da
  navegação anterior nos smokes HTTPS/AMQPS. Os harnesses foram
  ajustados para conferir o envio desabilitado sem sessão. O
  Guia/Ajuda foi verificado com 22 tópicos.
- Um smoke de regressão identificou que campos ocultos do publicador
  ainda estavam montados na navegação para Exchanges. O formulário
  passou a ser renderizado apenas na página Publicar. O estado de
  operações e feedback incerto permanece em memória. Package e check
  passaram no recorte atualizado. Capturas claro/escuro a 200% foram
  revisadas. A rodada final dos smokes e a matriz ainda estão em execução.
- Os 13 smokes de regressão passaram no mesmo ASAR após repetir troca
  de vhost, declaração de exchange e criação de binding. A publicação
  empacotada foi observada na fila e a matriz exercitou HTTPS degradado,
  retorno, rejeição, nack parcial e cancelamento incerto. Ajustadas
  as etapas finais de descarte e seleção do perfil no harness. A
  verificação completa do smoke novo e da matriz está sendo repetida.

### 2027-01-28 — T-7A-PREPARACAO

- “Continue de onde parou” iniciou a preparação do próximo contrato do roadmap.
  Retomada em `main` com árvore limpa e HEAD `967b47e`. A conclusão aprovada
  da 6E permanece registrada. O escopo desta Task é planejamento documental.
- Consultados AGENTS, avaliação tecnológica, estado, progresso, requisitos,
  arquitetura e fontes de AMQP. O contrato propõe gate antes da integração
  e depende do aceite para execução.
- Detalhadas seis decisões e sete critérios no
  [contrato 7A](docs/05-roadmap/roadmap.md#contrato-7a--publicação-amqps-com-confirmações).
  Destacam-se a associação ao vhost da sessão, um envio por ação,
  o orçamento do frame de propriedades e o tratamento de retornos
  e falhas após possível envio. Guia/Ajuda segue documentando o
  comportamento atualmente disponível.
- `npm run docs:check` e `git diff --check` passaram. Seis referências
  locais e os IDs de decisões e critérios foram conferidos. A revisão
  abrange cinco documentos; gate, build e testes funcionais aguardam
  aprovação. Próxima ação: obter aceite para executar a 7A.

### 2026-11-21 — T-6E-CONCLUSAO

- “Aprovo” aceitou manter a remoção indisponível e registrar o gate
  e o relatório em `test(bindings): verify binding removal behavior`. Os hashes dos oito arquivos
  conferiram com a revisão, na base `8ca3aa6`.
- No encerramento passaram `npm run docs:check` e `git diff --check`.
  Os resultados funcionais referem-se à execução anterior do gate.

### 2026-11-21 — T-6E-GATE

- “Aprovo” autorizou o gate e o relatório 6E-D01–04 e 6E-01–05. Retomada
  após `8ca3aa6` com os cinco documentos da proposta. Docker 29.8.0.
  Execução restrita ao harness e à documentação.
- As rodadas iniciais passaram 16 grupos por versão e falharam na recriação.
  O helper HTTP esperava `body` nas opções e o harness passou os campos
  diretamente. O HTTP 201 correspondia a uma chamada sem o corpo planejado.
  A execução com recriação via AMQPS passou 17 grupos por versão. Corrigida
  a chamada HTTP para testar também essa via em uma fixture separada.
- Gate final passou 36 verificações, incluindo recriação via HTTP e AMQPS,
  efeito de auto-delete em cadeia e bloqueio dos tokens especiais. A
  regressão da 6D passou outras 36. Check passou 320 testes e seis Node.
  Lint/formatação do harness final, links e limpeza conferidos. Recomenda-se
  manter remoção indisponível até haver garantia da preservação das
  exchanges e da identidade confirmada.

### 2026-11-21 — T-6E-PREPARACAO

- “Pode seguir para proxima etapa” autorizou preparar o contrato seguinte.
  Retomada em `main` limpa após `8ca3aa6`. Revisados FR-014, NFR-010,
  a identidade de binding da 6D e os handlers oficiais de remoção.
- O contrato propõe medir remoção exata, identidade ambígua e pontual,
  auto-delete, concorrência e perda de resposta. Conferidos quatro links,
  quatro decisões e cinco critérios. Passaram `npm run docs:check` e
  `git diff --check`. Próxima ação: aceitar o gate em brokers isolados.

### 2026-11-21 — T-6D-CONCLUSAO

- O proprietário aprovou a conclusão e o commit local `feat(bindings): add verified binding creation`.
  Os hashes dos 37 caminhos e do ASAR conferiram. No encerramento,
  passaram `npm run docs:check` e `git diff --check`. As verificações
  funcionais referem-se ao pacote macOS arm64 apresentado.
  O pedido de continuar abrange a preparação do próximo contrato.

### 2026-11-20 — T-6D-REVISAO

- “Aprovo e continue a proxima etapa” aceitou a revisão de 6D-D04 e a
  retomada da integração já autorizada após o gate. Base `d42b7da`.
  Usar a lista limitada do par apenas para identidades `.` e `..`.
  O aceite desta revisão antecede os resultados de conclusão e commit.
- Gate revisado passou 18 verificações por versão e limpeza completa,
  com conferência individual e por coleção limitada, incluindo fixture
  com 200/201, duplicidade, ausência e divergência. Integração concluída.
- Formulário, 39 métodos explícitos, verificação de alvos, uma escrita por
  ação e Guia/Ajuda integrados. Package e smoke de criação passaram. A
  matriz inicial chegou à etapa de leitura após a criação e falhou com a
  lista escondida pelo detalhe. O harness agora fecha o detalhe antes
  da leitura de regressão. No mesmo ASAR, a matriz retomada passou 38
  verificações em cada versão e registrou limpeza. Check passou 320 testes
  e seis Node. Passaram 13 smokes em sequência no mesmo ASAR. Smoke de
  criação repetido com espera de repaint nos dois temas. Guia/Ajuda de 21
  tópicos, 39 métodos e inventário conferidos. Windows, Linux e macOS x64
  seguem pendentes. Apresentar a conclusão e o commit local
  `feat(bindings): add verified binding creation`.

### 2026-11-20 — T-6D-EXECUCAO

- “Aprovo” aceitou 6D-D01–06 e 6D-01–07. Retomada em `main` na base
  `d42b7da`, com cinco documentos da proposta. Docker 29.8.0 disponível.
  Primeiro validar o contrato do POST e da leitura por identidade.
- A primeira rodada passou 4 grupos e falhou 13 por versão. Os formatos
  relativos observados foram incorporados ao candidato isolado. Na segunda,
  15 grupos passaram e dois falharam por versão. A chave `.` retornou a
  coleção e `..` retornou HTTP 400, inclusive com ponto escapado. Os POSTs
  retornaram 201. As duas rodadas registraram limpeza completa.
- Proposta para aprovação: GET limitado do par apenas para identidades `.`
  e `..`, com conferência de correspondência única. Integração dependente
  interrompida. Mudanças de execução restritas ao harness e aos documentos.
- A repetição final confirmou as mesmas duas falhas por versão e limpeza.
  O lint recusou uma regex de controles no harness. A checagem passou a
  usar códigos de caracteres. `npm run check` passou 314 testes e seis
  testes Node, typecheck, lint, formatação e Guia/Ajuda. `git diff --check`
  passou. Testes de falha de transporte e fronteira de produto seguem
  pendentes no contrato.

### 2026-11-20 — T-6D-PREPARACAO

- “Continue” iniciou a preparação do próximo contrato após `d42b7da`.
  A branch `main` estava limpa. Revisar criação de bindings em FR-014
  e a identidade retornada pelo Management.
- O contrato propõe dois tipos de destino, argumentos tipados e conferência
  por identidade validada de Location. Preparação documental com seis
  decisões, sete critérios e quatro links internos conferidos.
  Passaram `npm run docs:check` e `git diff --check`. Execução e gate
  aguardam aprovação.

### 2026-11-20 — T-6C-CONCLUSAO

- “Aprovo” aceitou manter a exclusão de exchanges indisponível e registrar
  o gate e o relatório em `test(exchanges): verify conditional deletion behavior`, com base em `2138fd6`.
- Conferidos os oito caminhos da entrega, relatórios das duas matrizes e
  resultados do check. Passaram `npm run docs:check` e `git diff --check`
  no encerramento. As verificações funcionais permanecem as da execução do
  gate. FR-013 conserva a declaração aprovada e a exclusão pendente.

### 2026-11-20 — T-6C-GATE

- “Aprovo” aceitou 6C-D01–04 e 6C-01–05 para o gate e relatório, com base
  em `2138fd6` e os cinco documentos da proposta. Docker 29.8.0 disponível.
  As mudanças de execução ficam no harness e na documentação.
- Gate final passou 18 verificações em cada versão. A proteção de saída
  preservou o alvo, mas bindings de entrada foram removidos e houve
  auto-delete em cadeia. A recriação por nome removeu o recurso substituto.
  O proxy confirmou aceite pelo broker com perda de resposta para o cliente
  e uma tentativa. Regressão 6A passou 22 verificações. Check passou 314
  testes e seis Node. Limpeza completa. Decisão de produto pendente.

### 2026-11-20 — T-6C-PREPARACAO

- “Continue” iniciou a preparação do contrato de exclusão de exchanges após
  a 6B, com a árvore limpa em `2138fd6` na branch `main`. Revisadas as
  condições de exclusão nas fontes oficiais da matriz.
- O código verifica bindings de saída. O gate proposto mede bindings de
  entrada, efeitos em cadeia, recriação por nome e respostas ambíguas antes
  da decisão sobre o fluxo de produto. Passaram `npm run docs:check` e
  `git diff --check`. Conferidos quatro links, quatro decisões e cinco
  critérios. Próxima ação: obter aprovação para executar a matriz isolada.

### 2026-11-20 — T-6B-CONCLUSAO

- “Aprovo” aceitou a conclusão e o commit local
  `feat(exchanges): add verified exchange declarations`. Retomada em `main`, base `80ad6f2`.
- Os hashes dos 35 arquivos e do ASAR conferiram com a versão apresentada.
  A sincronização do aceite foi documental. No encerramento passaram
  `npm run docs:check` e `git diff --check`. Os resultados funcionais são
  do pacote macOS arm64 apresentado. A validação nativa dos demais alvos
  segue pendente.

### 2026-11-20 — T-6B-EXECUCAO

- “Aprovo” autorizou 6B-D01–06 e 6B-01–07. Base `80ad6f2` e cinco documentos
  da preparação. Docker 29.8.0 disponível. Primeiro validar o adapter nos
  brokers isolados 4.4.0 e 4.3.6. Integração depende do resultado da matriz.

- Gate real passou 24 verificações por versão (48 ao todo), com as 16 combinações,
  conflitos, argumentos externos, TLS, permissão, nomes e vhosts. Relatórios
  indicam limpeza das duas fixtures. Iniciada integração após o gate.
- A ponte tem 37 métodos. Formulário, fluxo no main, conferência por GET,
  Guia/Ajuda de 20 tópicos e regressões integrados. A repetição ampliada do
  gate passou 25 grupos por versão, incluindo cancelamento antes do envio.
- Package macOS arm64 passou. A primeira execução do smoke de declaração
  exercitou o formulário e chegou ao encerramento em Exchanges. A rotina
  compartilhada esperava Conexões. O harness passou a navegar de volta antes
  de desconectar. Capturas nos dois temas a 200% revisadas. Em andamento a
  sequência de smokes e a matriz real do executável.

- Os 12 smokes passaram no pacote. A matriz inicial esperava recusa explícita
  ao redeclarar com outro tipo o nome Unicode de teste. O executável mostrou
  resultado incerto. O gate adicional reproduziu HTTP 500 nas duas versões.
  A regra 6B-D04 já prevê resultado incerto nesse caso. Ajustadas as asserções
  do harness para conferir o envio único, o resultado e o recurso preservado.

- “Continue de onde parou” retomou a validação. A matriz em 4.4.0 passou
  pela declaração e troca de vhost e parou na regressão TLS ao observar
  a sessão anterior encerrada. A espera agora exige uma nova sessão.
  Rodadas parciais registraram limpeza completa. No mesmo ASAR, o smoke
  ampliado passou cinco grupos, incluindo recuperação e reload sem escrita.
  A matriz retomada passou 40 verificações em 4.4.0. A execução em 4.3.6
  passou 40 verificações em seguida. O gate final passou 26 grupos por versão.
  Check com 314 testes e seis Node, package, 12 smokes sequenciais e 80
  verificações reais no executável macOS arm64. Capturas, Guia/Ajuda de 20
  tópicos, hash do ASAR e limpeza das fixtures conferidos. Validação nativa
  de Windows, Linux e macOS x64 pendente. Apresentar para aceite da conclusão
  e do commit local `feat(exchanges): add verified exchange declarations`.

### 2026-11-20 — T-6B-PREPARACAO

- “Continue” iniciou a preparação documental do contrato seguinte à 6A.
  Retomada em `main` limpa em `80ad6f2`. Revisar a declaração de exchanges
  em FR-013, o fluxo de escrita da 5B e as fontes oficiais da matriz.
- Propostas seis decisões e sete critérios para os quatro tipos de FR-013,
  com declaração única e conferência de propriedades. A revisão consultou
  o handler de Management em ambas as versões e o transporte local da 5B.
- Conferidos quatro links internos para o contrato e a numeração das decisões
  e critérios. Passaram `npm run docs:check` e `git diff --check`.
  As verificações desta preparação foram documentais. Próxima ação: obter
  aceite para testar o adapter em brokers isolados e executar a 6B.

### 2026-11-20 — T-6A-CONCLUSAO

- Na retomada em `main`, “Aprovo” aceitou a conclusão apresentada e o commit
  local `feat(exchanges): add scoped exchange and binding reads`.
- Os hashes dos 45 arquivos apresentados e do ASAR coincidiram com o registro
  da revisão antes da atualização documental do aceite. As evidências funcionais
  são da execução da 6A em macOS arm64. A validação nativa em Windows e Linux
  e as operações de escrita do M04 seguem pendentes.
- No encerramento, `npm run docs:check` confirmou a sincronização do Guia com
  a Ajuda offline e `git diff --check` passou.

### 2026-11-20 — T-6A-EXECUCAO

- “Aprovo” aceitou o contrato 6A, D01–07 e 01–08. Retomada em `main`,
  base `013c899`, com os cinco arquivos da proposta. Docker 29.8.0 arm64 disponível.
  Iniciar adapter e gate isolado antes de IPC/UI. Conclusão e commit pendentes.
- `node tools/testing/rabbitmq-real.cjs --exchanges-gate` passou 11 verificações
  por RabbitMQ 4.4.0/4.3.6, com TLS, escopo, paginação, bindings, limites e
  inventário preservado. Os dois relatórios registram limpeza completa. Sem
  contêineres ou redes de teste restantes. Integração iniciada.
- IPC de 35 métodos, tela Exchanges e Guia/Ajuda integrados. Package macOS
  arm64 e primeiro smoke da feature passaram. A primeira matriz mostrou as
  leituras de exchanges em 4.4.0 antes de falhar ao reutilizar o catálogo de
  vhosts na regressão. Rodada parcial limpa. Atualizar o catálogo no harness
  e repetir no mesmo ASAR. Referência da execução e das limitações em
  [evidências da 6A](docs/07-testing/exchanges-6a.md).
- O check passou com 308 testes em 40 arquivos e seis testes Node. A
  matriz intermediária passou 35 verificações por versão após o ajuste de
  foco do harness. A revisão acrescentou o título visível da direção dos
  bindings e antecipou a validação da rota antes da leitura das credenciais.
  Os smokes e a matriz foram iniciados novamente no pacote atualizado.
- ASAR final SHA-256
  `92bc68c328ced16e3b75508e15e1b26d44a88aaf801bd19a0af16ca46c3a22b6`.
  Passaram 11 smokes após atualizar asserções da navegação e estabilizar
  o foco da sessão e do purge no harness. Capturas finais nos dois temas
  a 200% revisadas. Os 22 checks do adapter repetiram no código final.
  A matriz no mesmo ASAR passou 70 verificações, 35 em cada versão.
  Inventário preservado, zero canais criados e limpeza completa. Referências
  locais e 15 entradas do ASAR conferidas. Validado em macOS arm64.
  Windows e Linux seguem pendentes. Apresentar para aceite da conclusão e
  do commit `feat(exchanges): add scoped exchange and binding reads`.

### 2026-11-20 — T-6A-PREPARACAO

- “Continue” iniciou a preparação documental após `013c899`, em `main`,
  com a árvore limpa e dois commits locais à frente de `origin/main`.
- Revisados requisitos, código atual e fontes oficiais de 4.4.0/4.3.6.
  O contrato 6A propõe leitura paginada, detalhe e bindings por direção,
  limites, tratamento da exchange padrão e gate do adapter antes da UI.
  FR-010 segue pendente na Etapa 5. Escritas do M04 exigem contratos próprios.
- Conferência documental de links, status, Git e sincronização do guia.
  Sem execução funcional, broker, empacotamento ou commit nesta preparação.
  Resultados anteriores permanecem limitados aos alvos já executados.
  Próxima ação: obter aprovação explícita para executar a 6A.

### 2026-11-20 — T-5C1-FOCO-E-MATRIZ

- “Aprovado” reiterou o aceite do proprietário. O aviso do macOS deixou
  o primeiro plano e a sessão está desbloqueada. Retomada em `main`,
  base `dd52421`, com o mesmo ASAR conferido e sem mudanças de produto
  desde a apresentação. Repetir o smoke com o diálogo real, manter a
  captura nativa anterior e executar a matriz isolada do pacote.
- A primeira repetição chegou às capturas a 200% com foco visível
  nos dois temas. O teardown procurou o perfil em Filas. O helper
  passou a voltar para Conexões antes do teardown compartilhado.
  Repetir o smoke completo e a matriz no mesmo pacote.
- Smoke de purge completo passou seis grupos no mesmo ASAR.
  Diálogo nativo cancelado por sinal com zero DELETEs. Capturas
  dos temas claro e escuro a 200% conferidas com foco visível.
  Iniciada a matriz isolada com RabbitMQ 4.4.0 e 4.3.6.
- A primeira matriz preservou 13 verificações e limpou o broker.
  O fixture do gate havia concedido acesso ao vhost para a conta
  que testa ausência desse acesso na matriz. O acesso restrito ao
  recurso foi isolado no gate. A matriz usa a conta original sem
  acesso ao vhost e testa a negação de purge por fila em outra conta,
  como previsto. Repetir no mesmo ASAR.
- A repetição passou 72 verificações no executável, 36 em 4.4.0 e
  36 em 4.3.6. O gate do adapter repetiu 20 verificações. Check final
  passou 299 testes e seis Node. Conferidos hash do pacote, guia e
  resultados. Limpeza completa dos brokers e redes de teste. Windows,
  Linux, cluster/HA e exclusão condicional permanecem pendentes.
- O aceite da conclusão e o registro local coeso acompanham
  `feat(queues): add confirmed message purge`, com pai `dd52421`.
  Próxima ação: aguardar solicitação própria para o próximo contrato.

### 2026-11-20 — T-5C1-RETOMADA

- O proprietário informou “Validado e aprovado, pode continuar” após
  a apresentação dos resultados parciais. Retomada em `main`, base
  `dd52421` e ASAR SHA-256
  `2eae2c5b940d65a64ffcb9977cb5fbad93becbe03c70a913c0ff914a10a6d20e`.
- A sessão gráfica está disponível. A aprovação do proprietário e as
  verificações executadas pelo agente têm registros próprios.
  Retomar foco, capturas e matriz no mesmo ASAR antes da apresentação
  do registro da entrega.
- Os nove smokes de regressão passaram no mesmo ASAR. O smoke de purge
  abriu o diálogo nativo e passou os cenários de cancelamento, aceite e
  incerteza, mas atingiu o prazo ao reabrir Filas depois de alterar
  tema/zoom. O harness foi ajustado para confirmar foco e usar teclado
  no alvo antes de repetir. O pacote foi preservado.
- Duas repetições pararam antes de conectar porque o Bunnies não
  recebeu foco. O macOS identificava `UserNotificationCenter` em
  primeiro plano. A captura nativa já foi obtida e será preservada.
  A próxima sequência pode repetir o diálogo sem refazer a captura.
- O aviso permaneceu em primeiro plano durante o monitoramento.
  `npm run check` passou novamente com 299 testes e seis Node. O
  ASAR mantém o mesmo hash. Smoke de purge com os dois temas e matriz
  do executável continuam pendentes, sem recursos de teste retidos.

### 2026-11-20 — T-5C1-INTEGRACAO

- Main, ponte com 32 métodos, detalhe de Filas, lookup exato em
  `detailed` e Guia/Ajuda integrados. Package macOS arm64 passou.
  As quatro suítes focadas passaram 35 testes. Typecheck passou após
  ajustar a tipagem da consulta do teste. O lint da primeira rodada
  encontrou três variáveis de teste sem uso, removidas antes da repetição.
- Os smokes de Perfis, HTTPS e AMQPS passaram. O ASAR desta rodada tem
  SHA-256 `2eae2c5b940d65a64ffcb9977cb5fbad93becbe03c70a913c0ff914a10a6d20e`.
  O bloqueio da sessão gráfica impediu iniciar os smokes com foco e matriz
  do pacote. Aguardando desbloqueio enquanto seguem as verificações
  independentes.
- Check integral repetido com 299 testes e seis Node aprovados.
  Conferidos 24 links novos em 13 Markdown, guia com 18 tópicos e
  conteúdo do ASAR com 15 entradas. Nenhum broker, recurso Docker ou
  processo de teste retido após as verificações já executadas.
- Com o código integrado, repetiram-se 20 verificações do gate 5C.1
  e 20 do gate de declaração 5B em 4.4.0/4.3.6, com limpeza completa.
  A sessão gráfica permaneceu bloqueada durante o monitoramento.
  Ao desbloquear, retomar smokes com foco, capturas e matriz no
  mesmo pacote. A entrega permanece em validação.

### 2026-11-20 — T-5C1-GATE-APROVADO

- Gate final passou dez verificações em cada RabbitMQ 4.4.0/4.3.6
  oficial arm64, com os dois formatos 404 tratados e cleanup completo.
  O observador confirmou Ready removidas, entregas sem ack e vínculos
  preservados, e contadores de retry adiado e dead-lettering pendente
  de 1 a 0 em quorum. [Evidências](docs/07-testing/queues-5c1.md).
- Retomar IPC/UI e Guia/Ajuda conforme o mesmo contrato aprovado.

### 2026-11-20 — T-5C1-EXECUCAO

- “Aprovo” aceitou a execução do contrato 5C.1 apresentado. Retomada
  em `main` na base `dd52421` com as cinco mudanças da proposta.
  Docker Engine 29.8.0 disponível. Escopo inicial: adapter e gate em
  4.4.0/4.3.6 isolados antes da integração. Conclusão, commit e
  exclusão condicional ficam para aceites próprios.

### 2026-11-20 — T-5C1-GATE-INICIAL

- Adapter e fixture do gate preparados. Check passou 291 testes e seis
  Node, além de typecheck, lint, formatação e docs:check.
- Gate inicial nas duas versões registrou três verificações aprovadas
  e seis falhas por versão, com limpeza dos dois brokers. O adapter
  devolveu RESPONSE nos DELETEs reais. Diagnóstico e repetição em
  andamento, antes de IPC, interface e Guia/Ajuda.
- A negociação com Accept somente JSON devolveu HTTP 406 nas duas
  versões, e o DELETE sem corpo funcionou após ajustar esse cabeçalho.
  O diagnóstico de fila ausente distinguiu dois envelopes 404 nas
  versões fixadas. O adapter passou a reconhecer os dois formatos.
  Integração aguarda o gate. [Evidências](docs/07-testing/queues-5c1.md).

### 2026-11-20 — T-5C-PREPARACAO

- “Continue” iniciou a preparação documental após a 5B em `dd52421`.
  Retomada com `main` e árvore limpa, um commit à frente de `origin/main`.
  Escopo desta Task: cotejar requisitos, código atual e fontes oficiais,
  preparar o contrato da 5C e apresentar a proposta para aceite.
- A fonte das duas versões fixadas mostra que quorum rejeita as
  condições de exclusão e stream as ignora. O GET prévio não vincula
  o DELETE à mesma instância. FR-010 permanece pendente. Purge fica
  na 5C.1 com gate pré-UI e diálogo nativo sobre o efeito irreversível,
  inclusive nova tentativa adiada e dead-lettering pendente em quorum.
- Cinco documentos de planejamento/estado no recorte. Produto,
  dependências e Guia/Ajuda preservados. Nenhum broker iniciado e
  nenhum teste funcional, package, smoke, commit ou push nesta Task.
- `npm run docs:check` confirmou Guia/Ajuda sincronizados. `git diff --check`
  passou e os dez links internos adicionados foram conferidos. Próxima
  ação: receber o aceite da 5C.1 antes de iniciar o adapter e o gate.

### 2026-11-20 — Conclusão e commit da 5B aprovados

- “Aprovado” aceitou a conclusão e autorizou o commit
  `feat(queues): add verified queue declarations`. Retomada em
  `main` na base `cd1c2bf`, com index vazio.
- Os 36 arquivos da apresentação, o SHA-256 do ASAR e os resultados
  da matriz com 38 verificações por versão foram conferidos. O
  registro documental integra a entrega aprovada.
- O aceite mantém os resultados e limites apresentados, inclusive
  a validação em macOS arm64 e RabbitMQ de nó único. Windows e Linux
  aguardam validação nativa. A preparação da 5C depende de solicitação própria.
- `npm run docs:check` e `git diff --check` passaram no registro. Os
  testes funcionais referem-se ao pacote já apresentado e conferido.

### 2026-11-20 — 5B verificada e pronta para revisão

- Check final passou 291 testes em 39 arquivos e seis Node. Package
  em macOS 27.0.1 arm64 e nove smokes passaram no ASAR apresentado.
  Guia/Ajuda incluem 17 tópicos, com 12 campos do perfil preservados.
- Gate final ampliado passou 20 verificações, dez por versão. Matriz
  no mesmo ASAR passou 76 verificações em RabbitMQ 4.4.0 e 4.3.6,
  38 por versão. Confirmadas criação, equivalência, conflitos,
  recusa por permissão, cancelamento, leitura pós-aceite e preservação
  das filas preexistentes. O cenário 5xx com Unicode manteve o TTL
  original e permitiu conferir o item manualmente.
- Capturas do formulário a 200% nos dois temas revisadas. Zero
  containers ou redes do harness restantes. Builds e smokes em Windows
  e Linux e cluster/HA permanecem pendentes. [Evidências](docs/07-testing/queues-5b.md).
- Próxima ação: obter aprovação da conclusão e do commit
  `feat(queues): add verified queue declarations`.

### 2026-11-20 — Validação empacotada da 5B retomada

- A sessão gráfica voltou a ficar ativa. A sequência de smokes
  pendentes e a matriz real foram retomadas no ASAR verificado.

- Os nove smokes passaram no mesmo ASAR. O smoke de declaração
  confirmou foco, teclado, recusa sanitizada, zero explícito, DLX
  e routing key vazias, cancelamento após envio, resultado incerto
  e verificação por leitura. Capturas dos dois temas a 200% revisadas.
  Matriz real no pacote em andamento.

- A primeira matriz atingiu o prazo esperando o conflito de
  redeclaração no vhost `literal%2F` em 4.4.0. Os 19 grupos
  anteriores passaram e os recursos próprios foram removidos.
  Gate diagnóstico passa a repetir o mesmo nome e vhost; o smoke
  passa a registrar o estado sanitizado em caso de prazo.

- O gate diagnóstico mostrou resposta 5xx nas duas versões ao
  redeclarar um nome com Unicode e percentuais no vhost literal.
  A conferência pelo observador encontrou o TTL original.
  O contrato já classifica resposta ambígua como resultado incerto.
  A matriz passa a exercitar esse resultado e a consulta manual em
  separado da recusa explícita com nome ASCII. O pacote é o mesmo.

### 2026-11-20 — 5B integrada e empacotada em validação

- Declaração e cancelamento entraram na ponte, agora com 30 métodos.
  O main revalida o contexto imediatamente antes do envio no socket TLS.
  A confirmação usa leitura projetada e o cancelamento classifica a fase
  local, enviada ou aceita. Formulário, Guia e Ajuda sincronizados.
- Check passou 291 testes em 39 arquivos e seis Node. O gate final
  repetiu 18 verificações aprovadas. Package macOS arm64 passou.
- Smokes de Perfis, HTTPS e AMQPS passaram no ASAR final. Conferidos
  o pacote e os dois comandos específicos. Docker confirmou zero
  containers ou redes do harness.
- Sessão gráfica bloqueada. Aguardam desbloqueio base/Ajuda, Sessão,
  Management, troca de vhost, Filas, declaração, capturas e matriz
  no executável. [Evidências 5B](docs/07-testing/queues-5b.md).

### 2026-11-20 — Gate 5B aprovado

- O gate inicial passou oito verificações por versão e falhou na
  asserção de churn de canais. O RabbitMQ omitiu a métrica quando
  nenhum canal havia sido aberto. A repetição conferiu os canais
  atuais e ausência de eventos de criação.
- `--declaration-gate` passou nove verificações em cada versão,
  18 no total, com limpeza. Confirmadas declaração, catálogo com DLX
  padrão/nomeada, identidades especiais, vhost `detailed`, conflitos,
  equivalência relaxada, permissões e cortes da fixture.
- Check antes da integração passou com 283 testes em 38 arquivos e
  seis testes Node. IPC, formulário e guia entraram em execução.

### 2026-11-20 — Execução da 5B autorizada

- “Autorizo” aceitou 5B-D01–07 e 5B-01–09, incluindo as verificações
  locais e isoladas previstas. Retomada em `main`, base `cd1c2bf`, com
  os cinco documentos da proposta e index vazio. Docker 29.8.0 e Node
  24.22.1 disponíveis.
- Início pelo adapter e pelo gate nas duas versões fixadas. A integração
  IPC/UI e a atualização do guia dependem do gate. Conclusão, commit e
  5C têm aceites próprios.

### 2026-11-19 — Preparação da 5B iniciada

- “Continue” iniciou a preparação do contrato 5B. Retomada em
  `main` a partir de `cd1c2bf`, com working tree e index limpos. A
  referência local `origin/main` também apontava para essa base.
- O escopo desta retomada é documental. A 5B cobre declaração de filas
  classic/quorum, argumentos e conflitos. A execução depende da aprovação
  do contrato. Exclusão e purge pertencem à 5C.
- Consultados o estado da 5A, FR-009, MVP-Q02, limites NFR, ADRs, código
  do serviço administrativo e referências oficiais do RabbitMQ.

- Proposta registrada com 5B-D01–07 e 5B-01–09. O PUT de item e a
  conferência pós-aceite incluem catálogo fechado, permissões e
  classificação de resultados incertos. O gate isolado antecede
  a integração IPC/UI e a atualização do guia de uso.
- `npm run docs:check` e `git diff --check` passaram. Conferidos 423
  links locais em 47 arquivos Markdown. O diff abrange cinco documentos
  de planejamento e estado, com index vazio. Testes funcionais, broker,
  package e smokes ficam para a execução autorizada.
- Próxima ação: obter aprovação do contrato detalhado.

### 2026-11-19 — Registro autorizado da 5A

- “Autorizado, pode prosseguir” aceitou o commit local
  `feat(queues): add scoped queue reads` após o aceite da conclusão.
  Retomada em `main`, base `2f1f6cc` e index vazio.
- Conferidos 42 caminhos e o SHA-256 do ASAR apresentado. Os sete
  documentos de aceite são as únicas diferenças do snapshot revisado.
  A atualização deste registro integra a mesma entrega.
- `npm run docs:check` e `git diff --check` passaram. As verificações
  funcionais e o pacote são os da apresentação anterior. Builds e smokes
  no Windows e no Linux permanecem pendentes.
- Próxima ação: aguardar solicitação de preparação do contrato 5B.

### 2026-11-19 — Conclusão da 5A aprovada

- “Aprovo a conclusao da 5A” aceitou a conclusão no recorte apresentado.
  Conferidos os 42 arquivos e o SHA-256 do ASAR contra o registro
  de revisão, com base `2f1f6cc` em `main` e index vazio.
- O aceite mantém o recorte de validação em macOS arm64, RabbitMQ
  4.4.0/4.3.6 de nó único e a pendência de builds e smokes no Windows
  e Linux. O registro deste aceite é documental. A autorização do commit
  `feat(queues): add scoped queue reads` permanece pendente.
- `npm run docs:check` e `git diff --check` passaram. A sincronização
  alterou apenas os sete documentos de aceite. Próxima ação: obter
  autorização para o registro do commit.

### 2026-11-19 — 5A verificada e pronta para revisão

- O mesmo ASAR macOS arm64 passou os oito smokes e a matriz real de
  70 verificações, 35 por versão em RabbitMQ 4.4.0 e 4.3.6. A matriz
  confirmou duas páginas reais, busca literal, homônimos no vhost
  temporário, invalidação de geração, recusa em `detailed`, acesso
  negado para usuário sem tag e ausência de escrita nas filas de fixture.
- Limpeza completa nas duas versões; zero containers ou redes do
  harness restantes. Revisadas quatro capturas nativas de lista e detalhe
  nos temas claro e escuro a 200%, com foco e rolagem local da tabela.
- `npm run check` passou novamente com 283 testes em 38 arquivos e seis
  testes Node após os ajustes no harness. ASAR conferido por SHA-256.
  Guia/Ajuda com 16 tópicos e 12 campos. Ver [evidências](docs/07-testing/queues-5a.md).
- Próxima ação: obter aceite de conclusão e do commit
  `feat(queues): add scoped queue reads`. Entrega de leitura da 5A
  validada em macOS arm64 e brokers isolados de nó único.

### 2026-11-19 — Retomada da validação empacotada da 5A

- “Continue a validacao” retomou as verificações pendentes. Sessão gráfica
  ativa, Docker 29.8.0, branch `main` em `2f1f6cc` e index vazio.
  SHA-256 do ASAR coincide com o pacote registrado nas evidências.
- Escopo: smokes sequenciais, revisão visual e matriz isolada no mesmo
  pacote. A conclusão e o commit continuam sujeitos a aceite próprio.

- Smoke base/Ajuda, Sessão (10 grupos), Management (oito) e troca de
  vhost (seis) passaram. O primeiro smoke de Filas após o desbloqueio
  chegou ao encerramento e atingiu o prazo porque o harness não
  selecionou o perfil ao voltar a Conexões. Corrigida a seleção no
  cenário. As capturas a 200% passam a usar a API nativa que inclui
  toda a janela. Repetição de Filas e matriz em andamento.

- O smoke de Filas passou seis grupos com as capturas completas. A
  primeira matriz chegou a 18 verificações em 4.4.0 e atingiu o prazo
  no retorno a Conexões por falta de seleção do perfil no harness.
  O broker e a rede foram limpos. A seleção explícita foi acrescentada
  também à matriz, que foi reiniciada no mesmo ASAR.

### 2026-11-19 — Validação parcial do pacote da 5A

- Check final passou 283 testes em 38 arquivos e seis testes Node, com
  typecheck, lint, formatação e guia sincronizado. Gate repetido passou
  28 verificações reais e limpeza nas duas versões. Conferidos 413 links
  locais em 47 Markdown, whitespace e escopo em Git.
- Package final macOS arm64, inspeção do ASAR e smokes de perfis, HTTPS e
  AMQPS passaram. Os dois testes de transporte foram atualizados após
  detectarem asserções antigas de que Filas permanecia desabilitada.
- A primeira execução do smoke base atingiu o prazo em tela cheia;
  tentativas do smoke de Filas atingiram o prazo na sessão/foco nativo.
  A sessão gráfica estava bloqueada. Aguardam desbloqueio o smoke base,
  Sessão, Management, transição de vhost, Filas, capturas e a matriz no
  pacote. Implementação e guia disponíveis no pacote de desenvolvimento.
  Conclusão e commit seguem pendentes. [Evidências](docs/07-testing/queues-5a.md).

### 2026-11-19 — Integração da 5A e primeiro pacote

- Tela Filas, duas operações específicas, limites/projeção e autorização
  adicional de AMQPS integrados. Listagem de `detailed` recusada no main
  antes de ler credenciais. Guia/Ajuda e M03 sincronizados com a interface.
- A primeira execução do check com a integração detectou referências de
  foco em cleanup e uma variável de navegador fora dos globals do lint.
  Ajustados o alvo de foco e as referências do harness. Na rodada seguinte,
  check passou 279 testes em 38 arquivos e seis Node.
- Package macOS arm64 passou após acrescentar a guarda antecipada e seu
  teste. Check final, gate repetido, smoke e matriz do pacote em execução.

### 2026-11-19 — Gate revisado e retomada da integração

- Primeira rodada revisada: 10 passaram e quatro falharam por versão.
  Uma edição inseriu um operando indevido no cálculo do tamanho esperado
  da página. O cálculo original foi restaurado.
- A repetição de `--queues-gate` passou 14 verificações em cada versão,
  28 no total. A fixture HTTPS contou zero requisições para a listagem
  de `detailed` e uma para o nome distinto `Detailed`. O detalhe direto
  de fixture manteve a identidade exata. Limpeza confirmada por versão.
- Início da integração IPC, tela Filas e guia. Verificações de pacote pendentes.

### 2026-11-19 — Revisão da 5A aprovada

- “Aprovo” aceitou o recorte para o vhost de nome exato `detailed`.
  A listagem deve ser recusada no main antes da rede, com diagnóstico na
  tela. A integração depende do gate revisado nas duas versões fixadas.
- Retomada em `main`, HEAD `2f1f6cc`, com adapter, harness e documentos
  do gate original no working tree. Index vazio. Docker Engine 29.8.0
  e Node 24.22.1 disponíveis. A conclusão e o commit têm aceite próprio.

### 2026-11-18 — Gate 5A reprovado

- Adapter e harness rodaram nas imagens fixadas. A primeira rodada teve
  11 verificações aprovadas e duas reprovadas por versão. A asserção de
  presença obrigatória das métricas foi ajustada para a regra de campos
  opcionais já aprovada e verificada com valores ausentes e zeros.
- Repetição diagnóstica: 12 passaram e uma falhou em cada versão.
  `detailed` e `d%65tailed` deram HTTP 200 com cinco filas de cinco
  vhosts. O detalhe individual funcionou. O adapter recusou a lista
  global. Limpeza completa e zero recursos Docker do harness.
- Revisão recomendada: recusar antes do I/O a listagem de filas no vhost
  de nome exato `detailed`, com motivo explícito. A integração de
  produto depende da decisão e de gate revisado. Guia/Ajuda descrevem
  a entrega disponível 4B.2. [Evidências](docs/07-testing/queues-5a.md).
- `npm run check` passou com 274 testes em 37 arquivos e seis Node
  após corrigir import do harness. `git diff --check` passou e 402
  links locais em 46 arquivos Markdown foram conferidos. O check e a
  revisão documental são independentes do gate reprovado. A 5A ainda
  aguarda testes no pacote.

### 2026-11-18 — Execução da 5A autorizada

- “Aprovo” respondeu à solicitação explícita de execução do contrato
  5A-D01–07/5A-01–10. Implementação dependente começa após o gate do
  adapter. Aprovação de conclusão e commit permanecem etapas próprias.
- Retomada em `main`, HEAD `2f1f6cc`, com os cinco documentos da proposta
  no working tree. Docker Engine 29.8.0 arm64 e Node 24.22.1 disponíveis.
- Início pelo adapter e harness isolado. Nenhuma execução funcional
  concluída para a 5A neste ponto.

### 2026-11-18 — Preparação da Etapa 5

- “Continue” iniciou a preparação do próximo contrato. AGENTS, PROJECTS,
  avaliação tecnológica, roadmap, estado, progresso, requisitos e código
  de sessão, Management e shell consultados.
- Retomada em `main`, HEAD `2f1f6cc` igual à referência local `origin/main`,
  com index e working tree inicialmente limpos. A árvore do merge coincide
  com `43113eb`, o commit aprovado da 4B.2.
- A preparação cobre a proposta documental da primeira entrega de filas.
  Verificações funcionais, execução em broker e implementação aguardam o
  aceite do contrato.

### 2026-11-18 — Contrato 5A pronto para aceite

- 5A-D01–07 e 5A-01–10 cobrem listagem de 100 itens por página, busca
  literal no vhost ativo, filtro local por tipo, detalhe de metadados e
  consumidores e dois métodos IPC (26 → 28). Reusar limites e vaga das
  leituras administrativas vigentes. 5B e 5C são recortes candidatos
  para contratos próprios.
- Revisadas as referências oficiais de filas/permissões e os handlers
  upstream. As diferenças de paginação observadas na 4B.1 justificam
  começar por gate isolado em 4.4.0 e 4.3.6 após aceite da 5A.
- `npm run docs:check` e `git diff --check` passaram. Conferidos os alvos
  de 396 links locais em 45 arquivos Markdown, incluindo as cinco
  referências à âncora da 5A. A árvore de trabalho contém cinco arquivos
  de planejamento/estado e o index está vazio. Verificações funcionais,
  broker, package e smokes ficam para a execução autorizada.

### 2026-11-18 — T-4B2-ACEITE-E-REGISTRO

- “Aprovado” aceitou a conclusão da 4B.2 e seu commit
  `feat(connections): switch vhosts after confirmed close`.
- Retomada em `4a35424`, branch `chore/modernization-app`, com index vazio.
  Conferidos os 46 arquivos, o ASAR apresentado e as evidências da matriz.
  O escopo desta tarefa é registrar a entrega aprovada e seu aceite.
- Resultados aceitos: 274 testes, seis Node, gate revisado de 12, package,
  sete smokes e 64 verificações reais. A verificação deste registro é
  documental. Os testes funcionais referem-se à execução anterior.
- `npm run docs:check` e `git diff --check` passaram. Verificados 376
  links locais em 45 arquivos Markdown e o hash do ASAR final.
- A Etapa 5 continua sujeita a contrato próprio.

### 2026-11-17 — T-4B2-PRONTA-PARA-REVISAO

- Check passou com 274 testes em 37 arquivos e seis Node. Package e sete
  smokes no ASAR final macOS arm64 passaram. Gate revisado de 12 checks e
  matriz no pacote de 64 checks reais aprovados em 4.4.0 e 4.3.6.
- A primeira tentativa da matriz final atingiu prazo na retomada de foco e
  polling em 4.3.6. Outra tentativa registrou sessão pausada antes da abertura
  em 4.4.0. Após ajustar a ordem de restauração e foco no harness, a matriz
  completa passou no mesmo ASAR. Cada tentativa limpou seus recursos.
- Ponte com 26 métodos, catálogo limitado e expiração no main, troca
  explícita em memória. Fechamento ou abertura anterior incertos bloqueiam
  a substituição. O perfil salvo volta a valer na próxima ativação.
- Guia/Ajuda sincronizados, capturas revisadas, ASAR
  `7b3600ede554e34851ef9b3ff6982542eabbb522281abcff9d3e1526d28b21e6`
  conferido e zero container/rede do harness remanescentes. Limitações de
  outros alvos/HA/assistivas/provider/releases mantidas.
- Pronta para aceite de conclusão e commit
  `feat(connections): switch vhosts after confirmed close`.

### 2026-11-17 — T-4B2-GATE-REVISTO

- `--vhost-gate-revised` passou seis grupos em cada versão, doze no total.
  A regra compartilhada bloqueou substituição após close sem confirmação e
  abertura anterior incerta. O adapter preservou nomes exatos por opção
  estruturada em fechamento confirmado. Começou a integração da 4B.2.

### 2026-11-17 — T-4B2-INTEGRACAO-E-PRIMEIRO-PACOTE

- Integrados catálogo, revisão e geração, comando específico, controle AMQPS,
  painel e guia canônico. Primeiro check passou 272 testes/37 arquivos e seis
  testes Node. Package macOS arm64 e sete smokes passaram.
- Primeira matriz passou 64 checks reais, 32 por versão, com limpeza. Confirmou
  troca do nome literal, perfil byte a byte, reativação e nenhuma abertura da
  substituta após fechamento incerto. ASAR desta rodada
  `7ce926e722b676fa49856f0dc64ca4f1bee828b464c146c18cf50a096531019e`.
- Revisão posicionou aviso antes das ações e o vinculou às descrições dos
  botões. Repetição de package e regressões no ASAR revisado em execução.
- Corrigidas as instruções de ativação do guia para indicar a seleção
  temporária. Acrescentadas negativas de recusa AMQP e revisão concorrente
  à suíte. Check passou 274 testes/37 arquivos e seis testes Node.
- Package final macOS arm64 e sete smokes sequenciais passaram. Capturas do
  painel em tema escuro e claro com zoom 200% revisadas. A matriz real final
  segue em execução no ASAR `7b3600ede554e34851ef9b3ff6982542eabbb522281abcff9d3e1526d28b21e6`.
- Na primeira matriz do ASAR final, 4.4.0 passou os 32 checks. Na 4.3.6
  passaram as primeiras 20 verificações, incluindo troca bem-sucedida. A
  regressão da retomada do HTTPS após minimizar/restaurar atingiu o prazo.
  Recursos temporários removidos. O harness torna foco e retomada observações
  distintas e registra estado sanitizado no prazo. Repetição no mesmo ASAR.

### 2026-11-17 — T-4B2-REVISAO-AUTORIZADA

- “Sim” aceitou interromper a transição quando o broker não confirma o
  fechamento e iniciar a substituta apenas após confirmação. O recorte
  inclui abertura anterior com resultado remoto incerto, conforme evidências.
- Retomada em `4a35424`, com documentos e harness da rodada anterior e index
  vazio. Docker Engine 29.8.0 respondeu. Revisar o contrato, provar a nova
  regra nas duas versões e continuar a 4B.2 condicionada a esse resultado.

### 2026-11-17 — T-4B2-GATE-REPROVADO

- Novo modo isolado `--vhost-gate` no harness real. A primeira medição via
  Management API mostrou o vhost anterior ainda listado após encerramento local.
  Consulta direta ao registro do container na segunda rodada confirmou duas
  conexões simultâneas em 4.4.0 e 4.3.6, cada uma sem canais.
- Resultado final do gate: quatro grupos passaram e um falhou por versão,
  saída 1 e limpeza completa. Nomes exatos, fechamento confirmado e recusa AMQP
  para um vhost visível ao usuário monitoring passaram. A falha é a transição
  após fechamento não confirmado, com registros de `/` e `equipe/pedidos`.
- Recomendação pendente: exigir fechamento confirmado para abrir a substituta e
  interromper a troca quando o estado remoto estiver incerto. A decisão exige
  aceite porque altera a semântica do contrato. Implementação de produto, guia e
  empacotamento aguardam gate revisado. [Evidências](docs/07-testing/vhost-transition-4b2.md).
- Verificações independentes: `npm run check` passou com 266 testes em 36
  arquivos e seis testes Node do patch. O gate A da 4B.1 passou novamente com
  12 verificações por versão. `git diff --check` passou e 369 links em 45
  arquivos Markdown foram conferidos. Nenhum package ou smoke novo.

### 2026-11-17 — T-4B2-AUTORIZACAO-E-INICIO

- “Autoriz” respondeu diretamente à solicitação de aceite do contrato
  4B.2/B2-D01–08/B2-01–10. Escopo inclui gate, implementação condicionada ao
  resultado, documentação e verificações locais previstas.
- Retomada em `4a35424`, com os cinco documentos da proposta e index vazio.
  Docker Engine 29.8.0 aarch64 respondeu em macOS arm64. Node 24.22.1 e
  npm 11.19.1 disponíveis. Nenhum resultado funcional novo até este ponto.
- Primeira tarefa: estender o harness isolado para o gate nas duas versões.
  A entrega da 4B.1 segue como último aceite de conclusão.

### 2026-11-17 — T-4B2-PLANEJAMENTO-INICIO

- Pedido: “Continue de onde parou”, após a conclusão/registro da 4B.1.
- Retomada: AGENTS/PROJECTS, avaliação tecnológica, roadmap, estado, progresso,
  requisitos, arquitetura, módulos e implementação vigente consultados.
- Git: branch `chore/modernization-app`, HEAD `4a35424`, igual ao remoto configurado,
  index e working tree inicialmente limpos. Nenhuma alteração do usuário detectada.
- Escopo autorizado inferido somente como preparação/apresentação do próximo
  contrato, conforme governança e precedente das etapas. Implementação 4B.2,
  brokers, package/smokes, dependências, commit e push continuam não autorizados.
- Direção em análise: seleção explícita de nome vindo de snapshot limitado
  da 4B.1, transição somente em memória e fail-closed da conexão AMQPS, sem editar
  perfil, aceitar URL arbitrária ou confundir visibilidade HTTPS com permissão AMQP.
- Testes: nenhuma execução funcional nova; apenas inspeção de documentação,
  código e Git. Próximo bloco: registrar contrato Proposed e sincronizar estado.

### 2026-11-17 — T-4B2-CONTRATO-PRONTO-PARA-ACEITE

- Contrato Proposed no roadmap com 13 campos, B2-D01–08 e B2-01–10. Recorte:
  catálogo efêmero (um snapshot/200 nomes/cinco minutos) no main, seleção exata
  e um método novo (25 → 26), sem URL/opções arbitrárias do renderer.
- Transição proposta: generation antes do I/O; cancelar/fechar/destruir AMQPS
  antigo antes de abrir o novo; contexto temporário sem gravar perfil. Falha fica
  degradada no alvo, sem rollback silencioso; HTTPS/visibilidade não comprovam AMQP.
- Gate inicial proposto nas duas versões prova nomes especiais, permissão negada,
  zero/uma conexão, zero canais, lifecycle/tokens antigos e retorno ao vhost salvo
  em nova ativação, antes de UI/guia como recurso disponível.
- Sincronizados: AGENTS, PROJECTS e roadmap/current-stage/progress. Produto,
  guia/Ajuda, manifesto/lock, assets, patch e implementação preservados.
- Testes funcionais/broker/build/package/smokes: não executados, fora do escopo da
  preparação. `npm run docs:check` e `git diff --check` passaram; 44 arquivos
  Markdown/364 links locais conferidos, sem alvo ausente. Diff restrito aos cinco
  documentos de planejamento/estado previstos; branch/HEAD preservados, index vazio.
- Próxima ação: apresentar o contrato e solicitar aceite explícito. Sem código,
  dependência, Etapa 5, commit ou push antes da autorização correspondente.

### 2026-10-28 — T-4A1-ACEITE

- Pedido: aprovar conclusão/commit da 4A.1 e acrescentar histórico vivo/guia/Ajuda.
- Concluído: retomada das instruções/Git, identificação da entrega apresentada,
  registro do aceite e criação deste histórico inicial.
- Em curso: conferir hashes da entrega antes do commit aprovado; nenhuma nova
  implementação misturada à entrega 4A.1.
- Decisão: manter a Task adicional em entrega separada; não avançar à 4A.2.
- Testes: os resultados acima são da execução anterior; nenhuma repetição funcional
  nesta sincronização documental.

## Referências

[Instruções](AGENTS.md), [estado resumido](docs/05-roadmap/current-stage.md),
[roadmap](docs/05-roadmap/roadmap.md), [progresso das etapas](docs/05-roadmap/progress.md),
[evidências 4A.1](docs/07-testing/profiles-4a1.md).

### 2026-10-28 — T-DOC1-PLANEJAMENTO

- Concluído: commit aprovado `fe4a252`, com 41 arquivos da 4A.1; nenhum push.
- Alterado: AGENTS agora exige ler este histórico antes de toda Task e atualizá-lo
  a cada Task/fase/alteração; contrato DOC.1 autorizado documentado no roadmap.
- Decisão: guia JSON local como fonte única, Markdown gerado para o README e React
  seguro para a Ajuda offline, sem nova dependência/IPC/rede ou mudança de URL.
- Em curso: conteúdo de cada função/formulário real, limitações e solução de problemas.
- Testes: hashes dos fontes/ferramentas apresentados conferidos; teste funcional
  não repetido para o aceite documental. Verificações DOC.1 ainda pendentes.

### 2026-10-28 — T-DOC1-CONTEUDO-UI

- Alterado: guia canônico JSON com 11 tópicos, cada campo real do formulário,
  ciclo de perfis/senhas, temas/menus, distribuição e solução de problemas.
- Implementado: gerador Markdown com check de sincronização, link no README e
  destino Ajuda offline no shell; índice por botões e foco, sem alterar URL/IPC.
- Ajustado: texto de disponibilidade na navegação/Sobre para refletir perfis locais
  e ausência de operações de broker. Novo ícone usa o padrão SVG já existente.
- Decisão: duas entradas npm para gerar/conferir o guia; check incorpora conferência.
  Manifesto só muda scripts, sem dependências/lock.
- Testes: ainda em preparação; não declarar aprovação até executar.

### 2026-10-28 — T-DOC1-TESTES-INICIO

- Concluído: guia Markdown gerado, typecheck inicial aprovado; interface inclui
  Ajuda e todos os tópicos sem renderizar HTML da documentação.
- Em curso: testes de conteúdo/campos, navegação/foco/URL e destino local; check
  completo, sincronização, package/smokes e revisão visual ainda pendentes.
- Decisão: testar também ausência de formulários/links remotos na Ajuda; preservar
  os smokes de segurança/perfis existentes e usar apenas userData temporário.

### 2026-10-28 — T-DOC1-SMOKE-PREPARACAO

- Implementado: smoke da Ajuda no executável, integrado ao smoke base; compara
  todo o conteúdo canônico, ativa modo offline, testa índice/foco/teclado/painel
  compacto e zoom 200%, preservando as negativas de segurança existentes.
- Testes: check inicial em execução; pacote e smoke ainda não executados para DOC.1.
- Pendências: conferir resultados, testar detecção de guia divergente e sincronizar
  documentos técnicos/estado; manter 4A.2 sem autorização.

### 2026-10-28 — T-DOC1-TESTES-AJUSTE

- Resultado: typecheck do primeiro check apontou opção exact indevida em duas
  consultas Testing Library novas (API diferente do Playwright).
- Corrigido: consultas de role usam comparação exata padrão da Testing Library.
- Em curso: repetir check antes de package/smokes; nenhuma limitação do produto
  foi contornada ou proteção alterada para o teste.

### 2026-10-28 — T-DOC1-RESULTADOS

- Executados/aprovados: check (133 testes/18 arquivos), docs:check, package,
  smoke:package com Ajuda offline e `node tools/testing/profiles.cjs`.
- Verificado no pacote: 11 tópicos completos, labels e exemplos do formulário,
  índice por teclado/foco, retorno ao índice, painel compacto, dois temas, zoom
  200%, URL fixa, zero nova API privilegiada e proteções de segurança preservadas.
- Regressão de perfis: CRUD, reinício completo, senha transitória descartada,
  corrupção preservada e confirmação simulada exclusivamente no main passaram.
- Teste negativo: cópia isolada do guia/gerador rejeitou Markdown divergente com
  exit 1; o guia real não foi alterado para essa verificação.
- Revisão visual: capturas locais do índice escuro, campos claros e zoom 200%
  inspecionadas; rolagem e retorno ao índice alcançáveis.
- Limites: macOS arm64 somente; confirmação nativa/tema por teclado, tecnologias
  assistivas e outros alvos permanecem pendentes; nenhuma validação de broker/provider.
- Em curso: sincronizar documentação técnica, estado e evidências; depois apresentar
  DOC.1 para aprovação de conclusão/commit. Sem novo commit ou push nesta Task.

### 2026-10-28 — T-DOC1-DOCUMENTACAO-REVISAO

- Sincronizados: arquitetura/navegação, produto/módulos, desenvolvimento/testes,
  roadmap/current-stage/progress e evidências DOC.1, além do guia/README/AGENTS.
- Inspeção: ASAR 793591 bytes, SHA-256
  `515d6f9d997a4121bb52bed6d8f56172449e0661358db2abb8f1c63b020df5da`; oito arquivos, IDs do guia no renderer,
  preload externo apenas electron, sem fixtures de senha ou documentos internos.
- Testes anteriores deste bloco: 133/18 e package/smokes aprovados; não repetidos
  por edição somente documental. Documentação/links e diff ainda em conferência final.
- Pendência: aprovação de conclusão DOC.1 e do commit
  `feat(help): add offline user guide and project status tracking`.

### 2026-10-28 — T-DOC1-ENTREGA-PARA-APROVACAO

- Concluído: revisão técnica/visual/documental, guia completo no README/app e
  regras permanentes de histórico no AGENTS. Estado/progresso/módulos sincronizados.
- Conferência: 37 arquivos Markdown, 279 links locais, 99 tabelas e
  11 âncoras do guia válidos; whitespace sem erros. 47 arquivos protegidos
  preservados byte a byte; package.json muda somente scripts, sem dependências.
- Testes efetivos: 133 testes/18 arquivos + check, package, Ajuda offline/segurança,
  perfis e caso negativo de documentação divergente aprovados em macOS arm64.
- Próxima ação: apresentar DOC.1 e aguardar aprovação de conclusão/commit
  `feat(help): add offline user guide and project status tracking`.
- Git: HEAD `fe4a252`, index vazio; alterações DOC.1 prontas para revisão, sem
  commit novo ou push. A 4A.2 continua não autorizada; limitações anteriores mantidas.

### 2026-10-28 — T-DOC1-ACEITE-COMMIT

- Autorização: “Aprovado” aceitou a conclusão DOC.1 e o commit apresentado.
- Conferido: os 27 arquivos apresentados mantinham exatamente seus hashes; ASAR
  `515d6f9d997a4121bb52bed6d8f56172449e0661358db2abb8f1c63b020df5da`
  preservado e index inicialmente vazio. Sem alterações posteriores do usuário.
- Alterado: aceite/estado sincronizados em PROJECTS, AGENTS, evidências, roadmap,
  current-stage/progress, arquitetura, produto e módulos. Código/guia/ferramentas
  permanecem os apresentados; nenhuma implementação adicional.
- Testes: 133/18, check, package/smokes e caso negativo são os resultados já
  executados/apresentados; não repetidos por ajustes exclusivamente documentais.
  Conferência de links, tabelas, whitespace e sincronização do guia neste aceite.
- Registro: este histórico integra o commit aprovado
  `feat(help): add offline user guide and project status tracking`; consultar o
  hash no Git e conferir working tree após gravar. Não registrar hash autorreferente.
- Limites/pendências: mantidos os gates de provider/release, nativos/assistivas e
  outros SOs/CPUs. Nenhum push ou execução 4A.2 autorizado por este aceite.

Conferência do aceite DOC.1: docs:check passou; 37 Markdown, 280 links locais,
99 tabelas e 11 âncoras válidos. Whitespace conferido; código, guia e
ferramentas apresentados preservados. Registro da conclusão integra este commit;
nenhuma nova fase ou push nesta Task. Resultados funcionais anteriores mantidos.

### 2026-10-28 — T-4A2-PLANEJAMENTO-INICIO

- Pedido: “Pode seguir para a próxima etapa”, após a conclusão DOC.1.
- Retomado: AGENTS/PROJECTS, estado/roadmap, arquitetura, ADRs de transportes e
  compatibilidade, requisitos e código de perfis. Git limpo em `66183f7`.
- Em curso: preparar o contrato detalhado da próxima implementação, ainda não
  apresentado/aprovado; não tratar o aceite DOC.1 como autorização de rede.
- Proposta: dividir 4A.2 em incrementos revisáveis; primeiro CA personalizada e
  teste HTTPS, depois teste AMQPS e ciclo de sessão, com contratos próprios.
- Justificativa: não há cliente de broker instalado ou transporte implementado;
  validar TLS/credenciais/IPC antes de incluir AMQP e sessão reduz o recorte.
- Testes: nenhuma execução funcional nova; consultas de código/documentação somente.
- Limites: sem instalação, conexão a brokers, mudança de código, commit ou push.

### 2026-10-28 — T-4A2-CONTRATO-PROPOSTO

- Preparado no roadmap contrato 4A.2A com todos os campos, nove critérios,
  escopo/arquivos/testes/exclusões e proposta de dividir 4A.2 em A/B/C.
- Escolhas Proposed: CA pública PEM com limites/seleção nativa; migração explícita
  v1/v2 com preservação; probe GET whoami, credencial só no main, TLS obrigatório,
  cancelamento/deadline e resultados datados sem sessão. Nenhuma decisão registrada
  como Accepted ou implementada.
- Fontes oficiais consultadas: RabbitMQ API 4.4, Electron dialog, Node HTTPS/TLS e
  X509; tipos Node locais conferidos. URLs HTTPS/TLS v24 e RabbitMQ 4.3 indisponíveis
  no acesso web, limitação registrada. Docker/OpenSSL apenas localizados.
- Atualizados: AGENTS, roadmap/current-stage/progress e este histórico. Guia e
  código do produto preservados, pois a funcionalidade continua indisponível.
- Testes: nenhum novo teste funcional/broker/TLS; conferência documental em curso.
- Próxima ação: apresentar contrato e obter aceite específico; sem instalação,
  migração, conexão, novo commit ou push nesta preparação.

### 2026-10-28 — T-4A2-PLANEJAMENTO-ENTREGA

- Concluído: contrato 4A.2A Proposed com 13 campos/nove critérios e divisão A/B/C
  para apreciação; nenhum código ou guia de função disponível foi alterado.
- Verificações: docs:check aprovado, 37 Markdown, 281 links locais e 101 tabelas
  consistentes; campos do contrato e whitespace conferidos. Apenas cinco arquivos
  de governança/documentação alterados; index vazio, nenhum arquivo novo.
- Testes funcionais: não executados nesta preparação; resultados DOC.1 anteriores
  mantidos como histórico, sem alegar teste HTTPS/TLS ou broker aprovado.
- Próxima ação: apresentar contrato e obter aceite específico antes de implementar
  4A.2A. Sem instalação, migração, acesso a cofre/broker, commit ou push.

### 2026-10-28 — T-4A2A-AUTORIZACAO

- Autorização: “Autorizo” aprovou executar o contrato detalhado 4A.2A.
- Retomada: branch chore/modernization-app, HEAD 66183f7; cinco alterações
  documentais da proposta preservadas, index vazio. Baseline registrado em out.
- Escopo: CA PEM limitada/diálogo nativo, schema v2 com backup v1, probe HTTPS
  explícito/cancelável, credenciais no main, UI/guia/IPC e testes isolados.
- Em curso: implementação do núcleo; nenhum teste novo ainda executado.
- Exclusões mantidas: AMQP/sessão/persistência de senha, novas dependências,
  commit antecipado ou push.

### 2026-10-28 — T-4A2A-NUCLEO

- Implementados para validação: leitura limitada de arquivos/CA, seleção opaca por
  janela/expiração, schema v2/backup v1 e consumo após gravação; sem senha em disco.
- Probe usa whoami, agente dedicado, TLS obrigatório, sub-limites e cancelamento;
  serviço invalida por revision/mudanças, sem sessão ou AMQP. IPC nomeado em canal
  próprio reutiliza autoridade de janela/frame/URL; ponte ampliada para 16 métodos.
- Em curso: fixtures TLS, testes e interface; nenhum novo teste aprovado ainda.
- Ambiente: LibreSSL 3.3.6 disponível; consulta Docker em curso, sem broker iniciado.

### 2026-10-28 — T-4A2A-FIXTURES-TESTES-INICIO

- Geradas/limpas fixtures efêmeras com CA/leaf/chave sintéticas e certificados
  expirado/hostname errado usando LibreSSL; nenhum material real do usuário.
- Docker: consulta info falhou porque o socket do daemon não existe. Não iniciar
  serviço do host; testes de RabbitMQ real ficam limitados pela indisponibilidade.
- Criados testes de CA, migração/backup, probe TLS real e ciclo de cancelamento.
- Typecheck identificou fixtures antigas sem trust/novo argumento da ponte e tipo
  de ambiente alargado no novo teste; ajustes de fixtures em curso.
- Nenhum novo teste funcional aprovado ainda; implementação da UI em andamento.

### 2026-10-28 — T-4A2A-INTERFACE

- Implementados para teste: Confiança TLS/seleção PEM/fingerprints no formulário e
  resumo; Testar HTTPS explícito/cancelar/resultado datado no perfil salvo.
- Contexto distingue ausência de sessão de teste HTTPS temporário. Formulário
  descarta seleção opaca ao fechar e mantém CA/segredo como ações independentes.
- Arquivos v2 alertam sobre leitura em versões antigas; AMQPS continua indisponível.
- Em curso: check do núcleo e atualização de guia/testes; ainda sem resultados finais.

### 2026-10-28 — T-4A2A-TESTES-PARCIAIS-REVISAO

- Aprovados nesta execução: 163 testes/24 arquivos, typecheck e lint. Cobrem TLS
  real/CA/hostname/expiração, arquivo/migração, cancelamento e IPC/UI.
- Revisão identificou necessidade de rejeitar bytes extras após DER e tornar o
  erro de formato Basic explícito; ajustes/testes adicionais em curso.
- Em curso: guia completo atualizado e smoke real do pacote; não declarar matriz
  RabbitMQ homologada (daemon Docker indisponível). Sem dependências novas.

### 2026-10-28 — T-4A2A-GUIA

- Atualizado guide.json: campos de confiança/seleção/fingerprints, tópico completo
  CA/teste HTTPS, migração/compatibilidade, senha enviada apenas sob ação explícita,
  cancelamento/erros/limitações e distinção de sessão. README acompanha estado real.
- Guia será regenerado e conferido; Ajuda usa a mesma fonte. Nenhuma promessa de
  AMQPS, sessão, provider real, release ou homologação de RabbitMQ adicionada.
- Revisão de núcleo: DER extra é rejeitado, formato Basic ganha diagnóstico próprio,
  e o teste de IDs duplicados exercita schema v2 válido antes da duplicidade.

### 2026-10-28 — T-4A2A-CHECK-AJUSTES

- Check após revisão: 164 testes passaram e um teste manteve expectativa antiga
  VALIDATION após criar TEST_CREDENTIAL_FORMAT; corrigida a expectativa específica.
- Melhorado diagnóstico de limite de CA, distinguindo arquivo grande de tipo
  inválido; proteções/limites preservados. Nova regressão cobre DER com bytes extras.
- Preparado smoke HTTPS do pacote com v1/migração, picker simulado só no main,
  autenticação/status/timeout/cancelamento, sockets e zoom; ainda não executado.

### 2026-10-28 — T-4A2A-PACOTE-PARCIAL-REVISAO

- Aprovados: check com 165 testes/24 arquivos, package e smokes base/Ajuda, perfis
  e HTTPS no executável. Runtime Electron 45.1.0/Node 24.22.1; deadline observado
  10.450 ms até feedback do runner, com timer de 10 s e sockets liberados.
- Capturas de CA/resultados em claro/escuro e zoom 200% inspecionadas.
- Ajustes de revisão: redação explícita de que teste não verifica AMQPS; erro de CA
  associado ao seletor. Smoke passa a exercitar proxy herdado no ambiente apenas
  do processo isolado, com trap loopback; nenhuma preferência global do SO alterada.
- Pacote/check/smokes serão repetidos por esses últimos ajustes. Broker RabbitMQ
  real continua não testado; Docker sem daemon. Sem commit ou push.

Ajuste de redação do bloco HTTPS aplicado após conferir a quebra de linha real do
JSX; validar no próximo pacote. Fontes oficiais de whoami consultadas como apoio
ao contrato de resposta; isso não substitui teste com RabbitMQ real.

### 2026-10-28 — T-4A2A-DOCUMENTACAO-TECNICA

- Atualizados M01/arquitetura/navegação/segurança/NFRs/desenvolvimento/testes e visão
  do produto/módulos. NFR-031–033 registram sub-limites aprovados no contrato.
- Detalhados schema v2/backup v1, tokens/16 métodos, ciclo de recursos e limite de
  cancelamento físico de DNS/I/O no SO. Guia/Ajuda já regenerados e conferidos.
- Revalidação oficial: release-information mantém 4.4.0 e 4.3.6 nas séries de
  referência; fontes dessas tags confirmam campo name no usuário de whoami.
  Consulta de código não substitui testes de broker: Docker continua indisponível.
- Smoke com proxy herdado isolado passou, sem requisições na trap; nenhuma alteração
  persistente de proxy/TLS do host. Falta pacote final após ajuste textual de UI.

### 2026-10-28 — T-4A2A-REVISAO-FINAL-NUCLEO

- Revisão diferencia erro de framing HTTP (HPE_*) de indisponibilidade de rede,
  retornando TEST_RESPONSE sanitizado; cenário TLS real com framing inválido adicionado.
- Redação do teste foi conferida no JSX; esclarece ausência de AMQPS/sessão.
- Check/package/três smokes serão a conferência final após esses ajustes; não
  ampliar testes após aprovação sem mudança/falha ou preocupação concreta.

### 2026-10-28 — T-4A2A-FIXTURE-FRAMING

- Check final: 165 testes aprovados; novo cenário de framing malformado expirou
  em 5 s no harness TLS cru. A fixture passou a consumir a requisição antes de
  responder e destruir explicitamente seu peer no finally, com sinal de proteção
  de 1,5 s no teste. Nenhum timeout/política do produto foi relaxado.
- Reexecutar cenário alvo antes de check/package/smokes finais; sem novo resultado
  funcional declarado até essa execução.

### 2026-10-28 — T-4A2A-ESTADO-EVIDENCIAS

- Sincronizados estado/AGENTS/roadmap e status parcial dos requisitos/MVP.
  Criadas evidências 4A.2A, ainda com campo de resultados finais a conferir.
- A implementação mantém limites contratuais; CA e credenciais estão no main,
  16 métodos específicos e migração só após salvar. Nenhuma etapa B/C iniciada.
- Próxima ação: concluir pipeline final e inspeção do artefato, validar links e
  registrar resultado preciso para revisão/aprovação. Sem novo commit ou push.

### 2026-10-28 — T-4A2A-VERIFICACAO-PACOTE-FINAL

- Cenário de framing corrigido passou (11 testes alvo); check completo passou
  com 166 testes/24 arquivos, typecheck/lint/format/docs:check; package passou.
- Smoke base final expirou no primeiro resize 1440x900, antes do fluxo funcional.
  Rodadas anteriores haviam passado. Acrescentado diagnóstico de dimensões/zoom/
  estado do próprio BrowserWindow e display ao erro; nenhuma asserção removida.
- Repetir somente lint/harness/smokes sobre o mesmo pacote já gerado, para resolver
  a falha de ambiente sem alterar produto ou controles de segurança.

### 2026-10-28 — T-4A2A-DIAGNOSTICO-DISPLAY

- Diagnóstico confirmou limite do host: tela 1440x900, área útil 1440x870; macOS
  limitava a janela normal a 1440x870. Zoom e estado da janela estavam normais.
- Harness passa a usar tela cheia exclusivamente na sua janela quando a dimensão
  exata exigida excede a área útil, mantendo as asserções 1440x900. Volta ao modo
  normal antes de dimensões menores e dos controles minimizar/maximizar.
- Nenhuma alteração de resolução/preferência global, produto, CSP ou segurança.
  Reexecutar lint/smokes no pacote existente; resultado ainda pendente.

### 2026-10-28 — T-4A2A-RESULTADOS-FINAIS

- Check final passou: 166 testes/24 arquivos, typecheck/lint/format/docs:check.
  Package passou; lint e três smokes sequenciais passaram após ajuste de harness.
- Base confirma dimensões exatas, temas/foco/controles, Ajuda completa de 12 tópicos
  offline e fronteiras de segurança. Perfis confirma CRUD/reinício/descarte de senha.
  HTTPS confirma CA/migração/Basic, erros/cancelamento/prazo/proxy/invalidação/cleanup.
- Prazo medido clique-feedback: 10.421 ms; deadline do serviço 10.000 ms coberto por
  teste controlado. Zero requests Chromium externos/trap de proxy e sockets limpos.
- ASAR conferido: 819.822 bytes, SHA-256
  ece1644c4ba1a6e5c3fc6e19249a8a075bbf956512aeda05239ed2aa0008f146.
  Oito arquivos de produto; preload só requer electron. Sem fixtures/chaves privadas/
  certificados sintéticos/sentinela de senha; 12 tópicos no bundle.
- Capturas finais dos temas/zoom inspecionadas. Documentos/evidências/estado
  sincronizados para revisão. RabbitMQ real não testado; Docker sem daemon.
  Nativos manuais/assistivas/outros SOs/CPUs/providers/releases continuam pendentes.
- Nenhuma dependência/lock/asset/configuração de janela ou política de segurança
  alterada; index vazio em 66183f7. Sem commit/push ou execução 4A.2B/C.

### 2026-10-28 — T-4A2A-REVISAO-ENTREGA

- Conferência documental concluída: 38 Markdown, 288 links locais, 105 tabelas e
  12 âncoras do guia válidos; docs:check, format:check e git diff --check aprovados.
- Conferidos 36 arquivos protegidos contra o snapshot inicial, todos preservados:
  dependências/lock, assets, configurações, janela/políticas e ferramentas do guia.
- Entrega pronta para revisão/aprovação de conclusão; registrar snapshot local com
  hashes dos arquivos apresentados e do artefato para conferir o aceite posterior.
- Conclusão/commit ainda não aprovados; HEAD 66183f7/index vazio. Próxima ação é
  apresentar somente esta entrega, sem iniciar AMQPS/sessão nem fazer push.

### 2026-10-28 — T-4A2A-ACEITE-COMMIT

- Autorização: “Aprovado” aceitou a conclusão 4A.2A e o commit apresentado
  feat(connections): add custom CA and HTTPS authentication tests.
- Retomada: AGENTS/PROJECTS/arquitetura/roadmap/estado e Git conferidos. Os 58
  arquivos apresentados e o ASAR mantinham exatamente os hashes registrados;
  HEAD 66183f7, branch chore/modernization-app, index inicialmente vazio.
- Identificada alteração adicional posterior em misc/window/components/Titlebar/index.tsx.
  Preservar byte a byte e fora do commit; não integra o pacote/testes apresentados.
- Sincronizados aceite/estado em PROJECTS, AGENTS, evidências, roadmap/progresso,
  arquitetura/requisitos/produto/M01; sem nova implementação, mudança de guia,
  ferramentas ou dependências. Conferência documental em curso antes do registro.
- Testes: 166 testes/24 arquivos, check/package/três smokes são resultados anteriores
  apresentados e aprovados; não repetidos por sincronização apenas documental.
- Este registro integra o commit autorizado, com pai 66183f7. Consultar seu hash
  no Git, evitando autorreferência. Conferir working tree e preservação da mudança
  local após gravar. Sem push, AMQP/sessão ou execução de 4A.2B/C.

Conferência do aceite 4A.2A: docs:check e git diff --check aprovados; 38 Markdown,
288 links locais, 105 tabelas e 12 âncoras válidos. Os resultados funcionais e o
artefato apresentados foram preservados. Selecionar somente os 58 arquivos da
entrega autorizada para o commit; manter a alteração posterior de Titlebar fora
do index, sem reverter ou publicar. Conferência pós-commit no Git encerra esta Task.

### 2026-10-28 — T-4A2B-PLANEJAMENTO-INICIO

- Pedido: “Continue as etapas”, após conclusão/commit aprovados da 4A.2A.
- Retomada: instruções/estado/arquitetura/ADRs de transportes e compatibilidade,
  requisitos, contrato anterior e código; Git limpo na branch chore/modernization-app.
- HEAD 9401448 (fix: hide actions in titlebar for mac), posterior ao commit aprovado
  966b4a2 da 4A.2A. Mudança da barra de título agora versionada pelo proprietário;
  preservá-la e revalidar seu efeito nos próximos testes, sem revertê-la.
- Escopo atual: preparar contrato específico 4A.2B (teste AMQPS/autenticação/vhost),
  revalidar cliente/documentação oficial e apresentar para aprovação de execução.
- Sem instalação, alteração de código/guia, conexão a broker, novo teste funcional,
  commit ou push. A 4A.2C permanece dependente de contrato próprio.

### 2026-10-28 — T-4A2B-PESQUISA-CONTRATO

- Confirmados em fontes oficiais e registry npm: amqplib 2.2.0 é a versão latest
  observada, Node >=18, tipos incluídos e nenhuma dependência de produção declarada.
  Não instalado; vulnerabilidades/compatibilidade ainda exigem validação real.
- Changelog registra mudança de heartbeat 0 na série 2 e APIs de recovery opcionais;
  proposta usará connect comum, heartbeat positivo e nenhuma reconexão automática.
- Especificação RabbitMQ diferencia vhost ausente/vazio e exige percent-encoding
  de barras. Contrato definirá parse estrito sem dupla decodificação, preservando v1/v2.
- API/implementação oficial encaminha socketOptions ao TLS; timeout de inatividade
  não substitui deadline total/cancelamento. Proposta exige socket próprio no main,
  encerramento limitado e prova de cleanup antes de devolver sucesso.
- Consulta registry via Python falhou na cadeia CA local; curl com validação TLS
  padrão e fontes web oficiais funcionaram. Nenhuma verificação TLS foi desabilitada.
- RabbitMQ 4.4.0/4.3.6 revalidados como referências; sem broker/teste funcional nesta
  preparação. Página Node v24 TLS indisponível no navegador; genérica indica v26,
  portanto runtime Electron/Node 24 permanece gate explícito dos testes futuros.

### 2026-10-28 — T-4A2B-CONTRATO-PROPOSTO

- Preparado no roadmap contrato Proposed com 13 campos/dez critérios verificáveis,
  arquivos/módulos, riscos, testes, dependência exata, resultados e exclusões.
- Propostos: parse estrito de vhost na URL salva (sem schema novo), CA compartilhada,
  SASL só em TLS, prazo total 15 s/close até 1 s dentro desse prazo, heartbeat 10 s,
  frameMax 128 KiB/channelMax 1 e uma operação HTTPS ou AMQPS por janela.
- Duas operações específicas propostas levam a ponte a 18 métodos; não criar canais,
  topologia, mensagens, sessão ativa, reconexão ou acesso a provider real.
- Adequar somente guia/smokes às ações por plataforma existentes em 9401448, sem
  restaurar a barra de título. Preservar resultados antigos como evidência histórica.
- Atualizados AGENTS/estado/roadmap/progresso/PROJECTS. Guia do recurso futuro e
  código/dependências preservados. Conferência documental em curso; sem novo
  teste funcional, instalação, conexão a broker, commit ou push.

### 2026-10-28 — T-4A2B-PLANEJAMENTO-ENTREGA

- Conferências aprovadas: docs:check, git diff --check; 38 Markdown/288 links locais/
  106 tabelas válidos, 13 campos do contrato presentes. Somente cinco documentos
  de instruções/governança modificados, index vazio, HEAD 9401448.
- Contrato Proposed pronto para apreciação. Código/guia/dependências preservados;
  nenhum novo teste funcional/TLS/AMQP/broker ou homologação declarado.
- Próxima ação: obter aceite explícito do contrato 4A.2B, incluindo amqplib 2.2.0,
  parâmetros de vhost/recursos e testes/artefatos locais previstos, antes de instalar
  ou implementar. Conclusão/commit e 4A.2C exigirão aprovações posteriores próprias.

### 2026-10-29 — T-4A2B-AUTORIZACAO

- Pedido: “Autorizo” aprovou executar o contrato 4A.2B apresentado, incluindo
  amqplib 2.2.0, parâmetros de vhost/recursos e testes/artefatos locais previstos.
- Retomada: branch chore/modernization-app, HEAD 9401448; cinco documentos da
  proposta preservados, index vazio. Mudança macOS versionada permanece intacta.
- Em curso: instalação dirigida/audit e implementação de parse/probe/coordenação.
- Não inclui sessão 4A.2C, canais/mensagens/topologia, provider real, commit ou push.

### 2026-10-29 — T-4A2B-NUCLEO-INICIO

- Instalado somente amqplib 2.2.0, com tipos próprios e sem dependências transitivas
  de produção. Audit: seis avisos preexistentes (2 baixos/4 moderados) de tooling;
  nenhum alerta para amqplib, sem auto-fix ou atualização fora do escopo.
- Implementação em curso: parser puro compartilhado para main/preview de vhost,
  transporte AMQPS com socket próprio, coordenação HTTPS/AMQPS e IPC de 18 métodos.
- Serviço HTTPS foi renomeado para ConnectionTestService para coordenar os dois
  comandos; nada de transporte genérico no renderer. Schema v2 permanece igual.
- Ainda sem teste novo aprovado; próximo bloco provará handshake/close/cleanup
  com TLS e peer AMQP sintético, antes de integrar a interface.

### 2026-10-29 — T-4A2B-PROVA-TLS-AJUSTES

- Primeiro cenário real confirmou SASL/vhost/close sem canais; parser rejeita
  Unicode malformado após regressão detectar surrogate substituído silenciosamente.
- Rodada ampla teve SIGSEGV do worker ao iniciar hostname localhost. Isolamento
  mostrou IPv4 direto aprovado e queda na conexão DNS com socket ainda conectando.
  Adapter agora aguarda connect TCP antes de fornecer o socket ao TLS; mantém
  propriedade/cancelamento no main, sem monkey patch ou API interna.
- Caso blocked adicionado: close de amqplib pode resolver sem confirmação nesse
  estado; rejeitar como AMQP_CLOSE, nunca sucesso pleno. Verificação em curso.
- Docker reconsultado: daemon/socket continua indisponível; sem broker/container
  real. Não iniciar serviço do host ou usar broker do usuário.
- Nenhuma suíte final aprovada ainda; repetir núcleo antes da interface.

### 2026-10-29 — T-4A2B-HANDSHAKE-REVISAO

- Após aguardar TCP, cenários DNS/TLS/CA/cancelamento passaram sem a queda anterior.
- API callback pública de amqplib escolhida para identificar close síncrono sem
  confirmação no atalho blocked; não depende de estado/stream privado da biblioteca.
- Fixture ajustada para enviar open-ok + blocked no mesmo registro TLS e exercitar
  exatamente o caso de evento anterior à criação do modelo. Um blocked recebido
  após iniciar close não impede sucesso se houve close-ok real.
- Fixture oversize passa a entregar o frame completo: só o tamanho anunciado fazia
  o parser esperar corpo e o teste cair em prazo. Nenhum limite do produto relaxado.
- Validação do núcleo ainda em curso; UI será integrada preservando resultados
  separados e exclusão mútua entre HTTPS/AMQPS.

### 2026-10-29 — T-4A2B-INTERFACE-TESTES

- Núcleo aprovado: 37 testes de parser/TLS/AMQP com CA/hostname/expiração/vhost,
  refusals, close confirmado/bloqueado, prazo de close e cancelamento/cleanup.
- UI implementada para validação: testes separados com resultado datado, exclusão
  mútua, cancelamento ao sair e preview de vhost no formulário/resumo; sem sessão.
  Componente comum ConnectionTest evita duplicar ciclo de operações nos dois botões.
- Acrescentados testes de coordenação (15 s, concorrência/cancelamento por transporte,
  senha, revision e respostas atrasadas), componentes e allowlist de 18 métodos.
- Typecheck inicial passou; lint exigiu remover escape desnecessário no parser.
  Revisão corrigiu dois identificadores renomeados indevidamente ao extrair componente.
  Suíte ampla em execução, sem aprovação final/package ainda.

### 2026-10-29 — T-4A2B-SUITE-INTERFACE

- Typecheck/lint e suíte passaram com 215 testes/27 arquivos após ajustes dos mocks
  e da expectativa de menu: teclado da barra customizada é exercitado em Linux,
  pois macOS agora usa o menu do SO conforme 9401448.
- Smoke base adaptado por plataforma: no macOS confere ausência de botões da barra,
  roles nativas e controles IPC reais, preservando testes de estado/zoom/segurança;
  demais plataformas mantêm clique/teclado dos controles customizados.
- Sem declaração de homologação manual do menu do SO. Preparando smoke AMQPS do
  executável, atualização do guia e package; esses resultados ainda pendentes.

### 2026-10-29 — T-4A2B-GUIA-SMOKE-PREPARACAO

- Guia/Ajuda atualizados com tópico AMQPS, prévia de vhost/campo, CA nos dois
  endpoints, erros/limites/efeitos e menus corretos por plataforma; Markdown gerado.
- Preparado smoke isolado AMQPS do pacote: nenhuma conexão automática, sem senha,
  TLS/SASL/vhost/close sem canais, erros/blocked, concorrência/prazo/cancelamento,
  revisão/reload/fechamento e zoom. Nenhum broker real nessa fixture.
- Check inicial parou no lint por globais de callbacks Playwright (crypto/storage);
  referências qualificadas com window. Próxima rodada inclui nova regressão de
  cancelamento antes de TCP/DNS concluir; pacote/smokes ainda pendentes.

### 2026-10-29 — T-4A2B-DOCUMENTACAO-TECNICA

- Sincronizados AGENTS/estado/roadmap/PROJECTS para execução autorizada; criadas
  evidências parciais e detalhes de arquitetura/segurança/NFR-034–036 do contrato.
- Registrados socket próprio/TCP antes de TLS, API callback pública/close bloqueado,
  parser compartilhado sem schema novo e limites de teste versus sessão/parser global.
- Typecheck/lint e 216 testes/27 arquivos passaram. Check parou apenas na formatação
  de linha da tela Sobre; corrigir formatação antes do pipeline de pacote/smokes.
- Guia/Ajuda têm 13 tópicos e prévia de vhost como novo campo de leitura. Restam
  resultados do executável, revisão do artefato/capturas e sincronização final.

### 2026-10-29 — T-4A2B-PACOTE-REVISAO

- Check passou com 216 testes/27 arquivos, typecheck/lint/format/docs:check;
  package darwin-arm64 gerado. Smoke base parou na asserção de estado da janela.
- Harness macOS chamava o próximo IPC antes de completar a restauração anterior;
  acrescentada espera/asserção de restauração e identificação do estado no erro,
  mantendo os critérios de minimizar/maximizar sem alterar produto/host.
- Revisão do adapter remove listeners próprios de erro/blocked quando o modelo
  fecha; nenhuma API privada usada. Revalidar check/package/smokes após esse ajuste.
- Nenhum broker RabbitMQ real, commit, push ou avanço à 4A.2C.

### 2026-10-29 — T-4A2B-SMOKES-RESULTADOS-REVISAO

- Check completo com 216 testes/27 arquivos e pacote passaram; quatro smokes
  sequenciais também passaram: base/Ajuda/segurança, perfis, HTTPS e AMQPS.
- AMQPS no Electron 45.1.0/Node 24.22.1: prazo clique-feedback 15.477 ms,
  cancelamento/revision/reload/close com sockets liberados e nenhuma sessão/canal.
  HTTPS regressão: 10.417 ms; zero requests externos pelo Chromium nos harnesses.
- Inspeção visual mostrou capturas nativas antes de o compositor pintar tema/scroll;
  helper passa a esperar dois frames, sem mudar produto. Repetir somente smoke
  AMQPS/capturas com prova adicional de DNS e IP no próprio runtime empacotado.
- Nenhuma versão de broker ou plataforma adicional homologada; Docker sem daemon.

### 2026-10-29 — T-4A2B-ARTEFATO-REVISAO-FINAL

- ASAR inspecionado: 947.976 bytes, SHA-256
  a9ebb984b6e2b1a7827339a921324400862ded77f68f8352f9332d0d332d8147.
  Nove arquivos incluindo licenças; preload só requer electron, AMQP só no main;
  13 tópicos presentes e nenhuma fixture/chave/sentinela de senha no pacote.
- Capturas finais com pintura aguardada revisadas (temas/zoom). DNS e IP no
  runtime empacotado passaram; última rodada AMQPS mediu 15.535 ms clique-feedback.
- 43 arquivos protegidos preservados contra baseline, incluindo 9401448/políticas.
  Lock só adiciona raiz/amqplib 2.2.0; sem transitiva ou alteração alheia.
- Revisão do critério de quit identificou prova adicional útil: smoke AMQPS agora
  encerra processo com handshake pendente, reabre e exige redigitação da senha.
  Reexecutar apenas esse harness/lint no mesmo ASAR; nenhum produto modificado.

### 2026-10-29 — T-4A2B-RESULTADOS-FINAIS

- Smoke AMQPS final aprovado no mesmo ASAR: DNS/IP, quit durante handshake pendente,
  zero sockets após sair e senha indisponível após reabrir. Prazo clique-feedback
  15.475 ms; deadline do serviço 15.000 ms, sem retry ou sessão/canal.
- Capturas de temas e zoom 200% revisadas; sem alteração de produto após o pacote.
  Check de 216 testes/27 arquivos, package e quatro smokes são os resultados finais.
- Revalidadas fontes oficiais: matriz 4.4.0/4.3.6 mantida, código callback/blocked
  do cliente fixado conferido; isso não substitui execução de RabbitMQ real.
- Evidências/estado/arquitetura/segurança/NFRs/M01/requisitos/MVP/dependências/progresso
  e guia/Ajuda sincronizados. Corrigida ambiguidade documental: arquivo não contém
  segredo em texto puro; a senha transitória de fato existe em memória no main.
- Próxima ação: conferência documental/whitespace/hashes e apresentação da 4A.2B
  para conclusão/commit. Sem novo commit, push, provider real ou etapa 4A.2C.

### 2026-10-29 — T-4A2B-CONFERENCIA-DOCUMENTAL-CLEANUP

- Conferência final aprovada: docs:check/format:check/whitespace, 39 Markdown,
  304 links locais, 109 tabelas e 13 âncoras; guia com 12 campos. Index vazio.
- Localizados dois diretórios temporários das execuções que terminaram em SIGSEGV,
  criados exatamente em 13:37:47Z e 13:39:16Z; correspondem aos dois testes registrados.
  Conferir marcador/configuração sintética e remover somente esses diretórios próprios.
  Nenhum certificado/configuração do usuário acessado ou removido.
- Preparar snapshot dos arquivos apresentados (incluindo três renomeações com
  caminhos antigos removidos) e hash do ASAR para conferir futuro aceite de conclusão.

Cleanup confirmado: os dois diretórios sintéticos das execuções interrompidas
foram removidos após conferir origem/marcadores; nenhuma fixture TLS própria
permanece no diretório temporário. Sem arquivo de usuário removido. Snapshot local
da entrega será usado para conferir alterações antes do eventual commit aprovado.

Entrega 4A.2B pronta para revisão: snapshot criado com 56 caminhos (três caminhos
antigos removidos por renomeação), hashes dos arquivos existentes e do ASAR.
HEAD 9401448/index vazio; código testado e guia preservados desde o pacote final.
Aguardar aprovação de conclusão e do commit feat(connections): add cancellable
AMQPS connection tests. Não executar 4A.2C ou push neste aceite pendente.

### 2026-10-29 — T-4A2B-RABBITMQ-REAL-INICIO

- Pedido: “Faça o teste com o rabbitmq real, o docker já está ativado.”
- Retomada: AGENTS/PROJECTS/arquitetura/roadmap/estado/progresso e Git consultados;
  branch chore/modernization-app, HEAD 9401448, entrega anterior preservada, sem staging.
- Docker respondeu com Engine 29.8.0; nenhum container em execução. Existem imagens
  de outros projetos, que serão preservadas.
- Escopo: provisionar exclusivamente containers temporários RabbitMQ da matriz
  aceita, TLS/usuários/vhosts sintéticos e portas loopback; exercitar o aplicativo
  empacotado e documentar resultados/cleanup. Sem broker do usuário, sessão 4A.2C,
  dependências novas, commit ou push. Testes reais ainda não executados.

### 2026-10-29 — T-4A2B-RABBITMQ-HARNESS

- Criado tools/testing/rabbitmq-real.cjs: imagens oficiais por digest, rede/container
  identificados por execução, somente portas host loopback, TLS efêmero e definições
  com hashes salteados de senhas geradas em memória. Nenhuma credencial no relatório.
- Testa executável existente por UI, HTTPS whoami, AMQPS/vhosts exatos, recusas,
  confiança padrão, cancelamento/prazo via relay TCP opaco e cleanup do broker.
- Confirmado snapshot: somente PROJECTS mudou entre a apresentação e esta Task;
  produto/artefato preservados. Pull 4.4.0 concluído; 4.3.6 ainda em curso.
- Lint/formatação e execução do novo harness em curso; nenhum resultado real
  declarado antes da confirmação. Sem commit/push ou próxima fase.

### 2026-10-29 — T-4A2B-RABBITMQ-CONFIG-AJUSTE

- Ambas as imagens oficiais arm64 baixadas. Primeira tentativa teve timeout de
  readiness; repetição com diagnóstico detectou management.tcp.port=none inválido
  (essa opção exige inteiro). Erro restrito à configuração do harness.
- Corrigido para manter eventual listener HTTP somente no loopback interno do
  container, sem publicação no host; o app/observador continuam exclusivamente TLS.
- Acrescentado diagnóstico de saída prematura do container com mensagens filtradas.
  Cleanup das duas tentativas confirmou remoção dos próprios containers/redes/dados.
- Reexecutar matriz; sem alteração do produto, relaxamento TLS, commit ou push.

### 2026-10-29 — T-4A2B-RABBITMQ-PRIMEIROS-RESULTADOS

- RabbitMQ 4.4.0 real iniciou com TLS. Passaram HTTPS/whoami, AMQPS abertura/close
  nos seis casos de vhost (padrão explícito/ausente, barra, % literal, Unicode e ponto),
  DNS/IP, senha incorreta, vhost ausente/sem permissão, usuário sem acesso, nova
  tentativa explícita e cancelamento durante TLS com exclusão mútua.
- Caso de deadline não atingiu a mensagem esperada: broker encerra seu handshake
  TLS antes do prazo do aplicativo. Ajustar exclusivamente timeouts do broker de
  teste para 30 s, permitindo observar o deadline 15 s do app sem fechamento remoto
  anterior. Não houve sucesso declarado para a matriz completa.
- Container/rede/certificados/dados temporários removidos pelo finally. Produto
  e ASAR intactos; nova execução do harness necessária.

### 2026-10-29 — T-4A2B-RABBITMQ-LOG-CHECK

- Com timeout do broker ajustado, cancelamento/prazo do app e rejeição da CA privada
  pela confiança padrão passaram nos endpoints reais 4.4.0; deadline clique-feedback
  medido em 15.463 ms. Restaram as conferências finais do observador/logs.
- Asserção do harness esperava ordem incorreta das palavras no log de vhost;
  fonte oficial rabbit_reader.erl v4.4.0 confirma “authenticated and granted access
  to vhost”. Corrigir a expectativa e guardar log local filtrado da fixture.
- Todos os recursos próprios removidos após a asserção; nenhuma mudança de produto.
  Reexecutar matriz para fechar os resultados completos, sem declarar sucesso final.

### 2026-10-29 — T-4A2B-RABBITMQ-440-APROVADO

- RabbitMQ 4.4.0 real: 20 verificações do executável passaram. API retornou versão
  exata; logs confirmaram os vhosts decodificados e encerramentos AMQP.
- Observador confirmou zero conexões/canais vivos, filas/consumidores e contador
  acumulado channel_created=0. Deadline clique-feedback 15.484 ms nesta rodada.
- Container/rede/certificados/userData próprios removidos, cleanup confirmado.
- Instância 4.3.6 real iniciou com TLS; mesma bateria em execução. ASAR preservado.

### 2026-10-29 — T-4A2B-RABBITMQ-MATRIZ-CONCLUIDA

- RabbitMQ 4.4.0 e 4.3.6 reais: 20 verificações por versão passaram no mesmo
  executável darwin-arm64/Electron 45.1.0/Node 24.22.1. Imagens oficiais arm64
  resolvidas e executadas pelos digests registrados nas evidências/relatórios.
- HTTPS/whoami, AMQPS/abertura/close, vhosts exatos, DNS/IP, senha incorreta,
  vhost inexistente/sem permissão, usuário sem acesso, nova tentativa explícita,
  CA padrão rejeitando a privada, cancelamento/exclusão mútua e prazo passaram.
- Deadline clique-feedback: 15.484 ms (4.4.0) e 15.574 ms (4.3.6); relay TCP opaco
  reteve resposta TLS do broker real. Serviço mantém prazo de 15.000 ms.
- Logs confirmaram vhosts e closes; API mostrou channel_created=0, nenhum canal/
  conexão vivo, fila ou consumidor. Nenhuma sessão ativa ou request externo Chromium.
- Cleanup confirmado: zero containers/redes próprios restantes, userData/keys/CA
  temporários removidos. Containers/redes/imagens de outros projetos preservados;
  imagens baixadas ficam no cache Docker. ASAR mantém SHA-256 anterior.
- Atualizar evidências/AGENTS/estado/progresso/roadmap/M01/estratégia de testes.
  Guia/Ajuda não mudam: nenhum comportamento/formulário foi alterado. Validar sua
  sincronização e checks do novo harness; conclusão/commit e 4A.2C seguem pendentes.

### 2026-10-29 — T-4A2B-RABBITMQ-REPRODUCAO

- Revisão fixou no harness os dois digests oficiais efetivamente executados, em
  vez de resolver novamente tags mutáveis nas próximas execuções. Relatório passa
  a registrar data/hora e exigir channel_created=0 sem cobertura condicional.
- Reexecutar matriz final após esse ajuste exclusivo do harness, nos mesmos
  digests/ASAR; nenhuma alteração funcional do app ou nova dependência.
- Evidências e instruções de reprodução em sincronização. Guia/Ajuda preservados.

### 2026-10-29 — T-4A2B-RABBITMQ-VALIDACAO-FINAL

- Rodada final com digests fixados/timestamp e contador de canais obrigatório:
  20 checks por versão passaram novamente em RabbitMQ 4.4.0/4.3.6. Prazo
  clique-feedback final: 15480 ms / 15492 ms, serviço 15.000 ms.
- npm run check repetido: typecheck/lint, 216 testes/27 arquivos, formatação e
  docs:check passaram. Os 40 checks reais não são somados à contagem Vitest.
- Evidências e documentação de continuidade sincronizadas; guia/Ajuda preservados
  e check de sincronização passou, pois não há alteração de comportamento/campos.
- Conferência final em curso: links/whitespace, hashes do produto/ASAR, recursos
  próprios removidos e atualização do snapshot para revisão. Conclusão/commit
  continuam pendentes; sem push ou início de 4A.2C.

### 2026-10-29 — T-4A2B-RABBITMQ-ENTREGA

- Conferência final aprovada: 39 Markdown, 322 links locais e 111 tabelas válidos;
  docs:check/format/lint/typecheck/216 testes e git diff --check aprovados.
- Matriz real final: 20 checks por versão, zero canais criados, cleanup confirmado.
  Nenhum container/rede próprio ou diretório bunnies-real-rabbitmq restante.
- Mesmo ASAR de 947.976 bytes, SHA-256
  a9ebb984b6e2b1a7827339a921324400862ded77f68f8352f9332d0d332d8147.
- Desde a apresentação anterior, somente documentos e o novo harness real foram
  alterados; produto/guia/assets/Titlebar/lock/ferramentas anteriores preservados.
  Snapshot da entrega atualizado para 57 caminhos, mantendo o snapshot anterior
  em out/4a2b-ready-review-before-real.json. HEAD 9401448/index vazio.
- Entregar resultados e aguardar aprovação de conclusão/commit 4A.2B. Pedido de
  teste real não foi interpretado como aceite de commit ou autorização 4A.2C.

### 2026-10-30 — T-CONSULTA-PROXIMA-FASE

- Pedido: “Qual a próxima fase?”; consulta ao AGENTS/PROJECTS/estado e roadmap,
  com branch chore/modernization-app, HEAD 9401448 e alterações existentes preservadas.
- Snapshot de revisão conferido: todos os 57 caminhos apresentados permaneciam
  idênticos antes desta atualização obrigatória do histórico.
- Próxima fase técnica prevista: 4A.2C, ativar/encerrar sessão e ciclo de recuperação.
  Exige contrato próprio e aprovação antes de implementação. Consulta não é aceite
  de conclusão/commit 4A.2B nem autorização da fase seguinte.
- Pendente imediato: aprovação de conclusão/commit 4A.2B, já verificada com 216
  testes e 40 checks reais em RabbitMQ 4.4.0/4.3.6 na execução de 29/10.
- Nenhum teste funcional repetido ou código alterado nesta consulta. Whitespace
  conferido; snapshot atualizado somente para esta entrada de histórico. Sem commit/push.

### 2026-10-30 — T-4A2B-ACEITE-COMMIT

- Pedido: “Aprove a 4A.2B, e siga para a próxima etapa” aceitou a conclusão da
  entrega apresentada e autorizou seu commit feat(connections): add cancellable
  AMQPS connection tests. Próximo trabalho: preparar contrato 4A.2C, sem antecipar
  implementação de escolhas ainda não apresentadas.
- Conferidos branch chore/modernization-app, HEAD 9401448, index vazio, os 57
  caminhos do snapshot e SHA-256 do ASAR: todos idênticos à revisão, sem mudanças
  adicionais do proprietário. Protegidos produto testado/guia/assets/Titlebar/lock.
- Sincronizando aceite em AGENTS/PROJECTS/estado/progresso/roadmap/evidências e
  referências correntes; sem mudança de código, comportamento, guia ou dependências.
- Resultados aceitos: check com 216 testes/27 arquivos, package/quatro smokes e
  40 checks em RabbitMQ real 4.4.0/4.3.6. Não repetidos para sincronização documental.
- Limitações aceitas: nó único/macOS arm64, demais alvos/cluster/HA/assistivas/
  nativos/providers/releases não homologados. Nenhuma sessão/operação de mensagem.
- Este registro integra o commit aprovado com pai 9401448; consultar seu hash no
  Git, evitando autorreferência. Conferir docs/links/whitespace antes do registro
  e os caminhos/parent/working tree depois. Sem push ou execução 4A.2C.

Conferência do aceite 4A.2B: docs:check e whitespace passaram; 39 Markdown,
322 links locais e 111 tabelas válidos. Código/guia/ferramentas apresentados
permanecem idênticos. Selecionar somente os 57 caminhos do snapshot e as mudanças
documentais de aceite nesses mesmos caminhos; conferir commit/parent após gravar.

### 2026-10-30 — T-4A2B-COMMIT-CONFERIDO-4A2C-INICIO

- Entrega aprovada registrada em ea116de8ec84f0f7246e1922fa4a60fb3dfb0634,
  feat(connections): add cancellable AMQPS connection tests. Parent 9401448 e
  57 caminhos exatos conferidos sem renames; Git mostrou 56 arquivos ao agrupar
  uma renomeação. Working tree limpo após registrar. Nenhum push.
- Escopo seguinte autorizado pelo pedido: investigar/detalhar contrato 4A.2C para
  apresentação/aceite. Não implementar sessão com parâmetros ainda não aprovados.
- Em leitura: ADRs/arquitetura, FR-004/005/019/025/027/029/030, NFR-012/013/018/019,
  coordenação/probes/IPC e shell atuais; revalidar APIs públicas/lifecycle do cliente.
- Sem instalação, teste funcional novo, acesso a broker ou mudança de produto/guia.
  Documentos propostos não devem apresentar sessão como recurso disponível.

### 2026-10-30 — T-4A2C-INVESTIGACAO-CONTRATO

- Probes atuais são transitórios; shell/contexto e footer mostram Sem sessão ativa.
  Sessão requer coordenador no main e estado compartilhado no shell, sem concluir
  M01 nem abrir canais/rotas de broker. Nenhuma implementação iniciada.
- Proposta em elaboração: sessão única, HTTPS whoami periódico/estado datado,
  AMQPS persistente com heartbeat e recuperação limitada; vhost derivado do perfil
  nesta etapa, sem listagem/seleção arbitrária antes da 4B.
- APIs públicas de close/error/blocked/unblocked confirmadas nos tipos instalados
  e callback_model v2.2.0. O loop interno pode processar eventos antes do callback:
  gate de teste de eventos precoces, sem ler/alterar stream/estado privado.
- Documentação de heartbeats/conexões e ciclo Electron consultada. Página remota de
  callback_api.d.ts indisponível; tipos locais da versão exata foram lidos.
- Reconexão deve seguir NFR-019, distinguir disponibilidade por endpoint e não
  repetir autenticação/permissão/TLS/protocolo inválido; limites propostos serão
  submetidos no contrato, sem marcar novos NFRs/ADRs como aceitos.

### 2026-10-30 — T-4A2C-CONTRATO-PROPOSTO

- Preparado contrato no roadmap: 13 campos/12 critérios e C-01–07 Proposed,
  arquivos/módulos, tarefas/gates, critérios e testes com versões/digests já aceitos.
- Propõe sessão única, vhost da URL salva, AMQPS persistente sem canais e whoami
  periódico/datado; estados parciais, cinco retries por endpoint/ativação, jitter,
  pausas em background/suspend, generation/sequence e cleanup limitado.
- Ponte proposta: 22 métodos, com getSessionState/connectSession/disconnectSession/
  onSessionState. Cotas/lifecycle/IPC dependem do aceite do contrato; nada implementado.
- Listagem/seleção de vhosts, versão/capacidades/recursos ficam na 4B. Gate de
  eventos precoces exige teste e interrupção se comportamento seguro requerer
  troca de cliente/versão ou API privada; não tratar risco como resolvido.
- AGENTS/estado/progresso/PROJECTS sincronizados; guia/Ajuda/código/lock/assets
  preservados. Conferência documental/whitespace em curso antes da apresentação.
- Nenhuma instalação, teste funcional, sessão, broker, package, smoke ou commit da
  proposta. Aceite de conclusão 4A.2B não é autorização dos novos parâmetros.

### 2026-10-30 — T-4A2C-PREPARACAO-ENTREGA

- Conferência aprovada: docs:check e git diff --check; 39 Markdown, 322 links
  locais e 114 tabelas válidos; 13 campos/12 critérios/C-01–07 do contrato presentes.
- Somente cinco documentos de governança/planejamento mudaram desde ea116de;
  179 arquivos fora do recorte preservados, incluindo código/guia/lock/assets.
  Index vazio; nenhum commit/push da proposta ou novo teste funcional.
- Contrato pronto para apresentação e aceite de implementação. A conclusão/commit
  da 4A.2B está registrada em ea116de; C-01–07/limites ainda Proposed. Próxima ação
  é obter aprovação do contrato antes de instalar/alterar código/conectar sessão.

### 2026-10-30 — T-4A2C-AUTORIZACAO-INICIO

- Pedido: “Autorizado” aprovou o contrato detalhado 4A.2C/C-01–07 e sublimites,
  verificações locais/isoladas e quatro métodos específicos adicionais propostos.
- Retomada: AGENTS/PROJECTS/contrato e Git consultados. Branch chore/modernization-app,
  HEAD ea116de, cinco documentos da proposta preservados e hashes conferidos;
  index vazio. Aprovação não inclui 4B, nova dependência, commit ou push antecipados.
- Primeiro bloco: provar APIs públicas do amqplib 2.2.0 com sessão persistente,
  heartbeat, close e eventos precoces. Conforme contrato, interrupção do trabalho
  dependente se houver comportamento inseguro sem solução dentro dessas APIs.
- Testes novos ainda não executados. Não alterar guia para recurso não disponível.

### 2026-10-30 — T-4A2C-GATE-PRIMEIRA-REPRODUCAO

- Harness tools/testing/amqps-lifecycle.cjs usa processos filhos próprios e APIs
  públicas, sem uncaughtException global, patch ou leitura de stream/estado privado.
- Reprodução inicial em Node 24.22.1: normal/heartbeat/close e eventos tardios
  funcionaram; open-ok+Close 403 e open-ok+frame inesperado encerraram filhos com
  exit 1 antes do callback público. Blocked precoce perdeu evento, sem falso
  fechamento confirmado. TCP próprio não impediu a exceção dentro do parser.
- Primeiro relatório não foi gravado porque package.json não é export público do
  amqplib; corrigida só leitura de metadados via filesystem de fixture. Aumentado
  tempo do caso sem heartbeat para observar dois intervalos completos sem tráfego,
  sem relaxar heartbeat nem alterar biblioteca.
- Execução final acrescenta API Promise e runtime Node do Electron para os dois
  cenários fatais; gate ainda em curso. Suíte de produto não foi alterada.
- Registry npm consultado por curl/HTTPS validado: latest observado ainda 2.2.0,
  nenhuma dependência de produção. Nenhuma atualização/instalação aplicada.
- Trabalho dependente de sessão/UI interrompido, conforme contrato. Avaliar
  alternativas e preparar decisão concreta para aprovação se confirmado.

### 2026-10-30 — T-4A2C-GATE-RESULTADO-DECISAO

- Rodada final: 11 cenários isolados, seis saídas anormais código 1. Close 403/frame
  inesperado após open-ok falham em Callback/Promise Node 24.22.1 e Callback no
  Electron 45.1.0/Node 24.22.1 em modo Node. Zero sockets/canais/filhos restantes.
- Normal 22 s com heartbeat/close confirmado, eventos tardios, close 200 precoce,
  blocked sem falsa confirmação e perda de heartbeat por 34 s também exercitados.
  Certificados removidos. Gate manual retornou 1, reprovado.
- npm run check passou separadamente: 216 testes/27 arquivos, typecheck/lint/
  formatação/docs:check. Isso não aprova o gate. Sem novo package/smoke, broker real
  ou sessão de produto implementada.
- Diagnóstico: loop inicia antes do callback/modelo público; socket próprio e
  Promise não corrigem. Impacto no probe anterior é inferência do caminho comum,
  sem alegar teste de GUI/produção ou CVE.
- ADR-0008 Proposed recomenda patch de uma linha para adiar loop com setImmediate,
  sujeito a aprovação/testes. Alternativas: utilityProcess ou troca de cliente.
  Diff/hashes só calculados em memória, nada aplicado.
- Fonte instalada preserva hash original
  0966aae8e582c2ec6e137cb8773deb28b962a287d28890c61504b83cee1d803b.
  Sem nova dependência, handler global, API privada no app, commit ou push.
- Sincronizar estado/AGENTS/progresso/NFR/segurança e índice arquitetural; entregar
  evidências e decisão revisável antes de retomar implementação dependente.

### 2026-10-30 — T-4A2C-GATE-REVISAO-ENTREGA

- Conferências finais: docs:check/whitespace aprovados; 41 Markdown, 340 links
  locais, 117 tabelas válidos; sete ADRs Accepted e somente 0008 Proposed.
- Catorze caminhos no recorte (documentos da proposta/autorização/decisão, fixture
  e harness); 173 arquivos fora dele preservados, incluindo produto/guia/lock.
  Biblioteca mantém hash original; ASAR idêntico ao da 4A.2B.
- Relatório final confere 11 cenários/seis saídas anormais, zero sockets/canais;
  nenhum filho ou diretório TLS temporário restante. Check de 216 testes passou,
  mas gate manual continua reprovado. Sem package/smoke/broker/sessão novos.
- Preparado ADR-0008 com alternativas, diff de uma linha/hashes, implantação
  reprodutível proposta e critérios obrigatórios. Não aplicado ou executado.
- Entregar evidências e solicitar aceite específico de A antes de alterar a
  dependência/retomar trabalho dependente. Sem conclusão/commit/push/4B.

### 2026-10-30 — T-ADR0008-A-AUTORIZACAO

- Pedido: “Autorizo aplicar e testar a alternativa A da ADR-0008” aprova a exceção
  delimitada: patch de uma linha/hashes, aplicador/verificador sem pacote novo,
  instalação/build controlados e testes/instalação limpa. Sem commit/push.
- Retomada: AGENTS/PROJECTS/ADR/estado/evidências e Git consultados; 14 caminhos
  da revisão preservados, hashes conferidos, branch chore/modernization-app,
  HEAD ea116de/index vazio. Biblioteca ainda original no início.
- Próxima ação: implementar/verificar aplicação reproduzível e executar gates.
  Somente gate aprovado permite retomar trabalho dependente 4A.2C já autorizado.
  Não ampliar diff, trocar cliente ou usar handler global para ocultar erro.

### 2026-10-30 — T-ADR0008-A-APLICACAO-REGRESSOES

- Aplicador/verificador e seis testes adicionados; aplicação idempotente e recusa
  de hash/versão/artefato desconhecido provadas. Hunk aplicado uma única vez,
  hash final e429dd17f333dcedf925c692c862bc3aa8a85cbed971396456d9df61d2a98de6.
- Root postinstall/precheck/prestart/prepackage e build main verificam patch.
  Lock alterou somente hasInstallScript da raiz; sem pacote/versão/transitiva nova.
- Onze cenários originais repetidos após patch: nenhum filho caiu; erro/close
  precoce chegou aos handlers, inclusive Promise/Electron Node. Ampliar gate para
  abort/close e provar término sem esperar heartbeat, além de ambos modelos no Electron.
- Regressão do probe detectou mudança relevante: com loop adiado, blocked seguido
  de CloseOk real pode terminar confirmado. Separada prova positiva com ack real
  da negativa blockedNoClose, que não envia ack; não remover teste de confirmação.
- Lint recusou throw em finally do aplicador; cleanup usa rmSync de arquivo temporário
  próprio. Instalação isolada em curso, sem tocar node_modules do workspace.

### 2026-10-30 — T-ADR0008-A-GATE-INSTALACAO-APROVADOS

- Gate ampliado: 30 cenários, nenhum filho anormal, zero canais/sockets e término
  dentro de orçamentos por cenário. Callback/Promise em Node/Electron Node cobrem
  eventos precoces/tardios, close no callback e abort antes/depois do loop.
- Cleanup usa destruição pública do socket com erro fixo, propagando encerramento
  ao TLS/heartbeater; probe recebeu o mesmo ajuste. Sem outro hunk da biblioteca.
- Harness corrigido para chamar close pela API Promise correta (sem callback),
  mantendo prova de ack no peer. Nenhuma asserção de segurança removida.
- Instalação isolada passou: npm ci --ignore-scripts resulta em recusa no verify
  e build main; npm ci normal aplica patch, verify/build/seis testes passam, lock
  idêntico e diretório próprio removido. Workspace não foi reinstalado.
- npm run check passou com 217 testes/27 arquivos e seis testes Node do aplicador,
  typecheck/lint/formatação/guia. Lock só acrescenta hasInstallScript na raiz.
- Conforme item 6 da ADR aceita e autorização original 4A.2C, retomar adapter/
  sessão e integrações dependentes. Sem commit/push ou avanço à 4B.

### 2026-10-30 — T-4A2C-RETOMADA-NUCLEO

- Gate/instalação de A aprovados liberaram retomada: extraído amqpsConnection com
  handle restrito, sem canais/modelo exposto, aguardando loop inicial antes de
  declarar abertura e encerrando socket com erro fixo para cleanup do cliente.
- Probe reusa adapter. Cancelamento sem reason próprio é normalizado para
  AMQP_CANCELLED; erro de confirmação nunca vira sucesso. Fixture positiva usa
  blocked durante close com ack real; negativa sem CloseOk preservada.
- Núcleo SessionService/DTO e lease de atividade implementados/testados isoladamente,
  sem compor sessão no app/IPC/UI ainda. Sete casos de núcleo + 21 do probe passaram
  (28 alvo), incluindo cotas, TLS terminal, background/suspend, ownership e stale.
- Próximo bloco verifica pacote/regressões reais da correção/adapter antes de
  integrar superfície de sessão. Este estado não é conclusão da 4A.2C.
- Sem nova dependência/transitiva, alteração TLS, provider, publicação ou commit/push.

### 2026-10-30 — T-ADR0008-A-PACOTE-MATRIZ-E-IPC

- Pacote da correção/adapter passou com quatro smokes sequenciais e 40 checks
  reais 4.4.0/4.3.6; artifact/hashes em out/4a2c-a-artifact.json. Esse pacote ainda
  tem 18 métodos e não inclui integração de sessão posterior. Não confundir alvos.
- Retomada 4A.2C: parser/IPC específico, composição/lifecycle, ponte fonte de 22
  métodos e provider/ações/contexto de UI implementados, em validação. Sem pacote
  dessa superfície ainda. Produção permanece distinguida; broker pages indisponíveis.
- Tipo IPC corrigido para eventos nomeados explícitos (overloads Electron); estado
  de sessão validado no preload, sem objeto Electron entregue. Atualizar guia e
  ampliar testes/smokes antes de considerar a etapa pronta. Sem commit/push.

### 2026-10-30 — T-4A2C-INTEGRACAO-GUIA

- Check integrado passou com 227 testes e seis testes Node do patch; IPC de sessão,
  UI/contexto e ciclo de vida compostos. Nenhum pacote dessa superfície ainda.
- Revisão acrescentou proteção contra restauração após close durante revisão e
  testes de blocked sem reconexão; respostas da sessão também validadas no preload.
- Guia canônico/Ajuda e Sobre/README atualizados para sessão, limites, efeitos de
  background/suspend, recuperação e encerramento; pendente gerar/verificar Markdown.
- Próximo bloco: testes adicionais, pacote de 22 métodos e regressões/novos cenários
  reais. Resultados do pacote anterior de A permanecem distintos. Sem commit/push.

### 2026-10-30 — T-4A2C-REVISAO-TESTES-PACOTE

- Novos testes de fronteira/assinatura/preload/provider e corrida de close passaram
  com 233 testes/31 arquivos. Check apontou tipo de Promise no teste e formatação;
  corrigidos. Harness novo corrigiu referências explícitas a window no lint.
- Documentação operacional sincronizada: oito ADRs Accepted, A aplicada/gate
  aprovado e 4A.2C em validação, mantendo o registro histórico da falha original.
- Harness de sessão local e matriz real ampliados: heartbeat, background, cortes
  por endpoint, recuperação e confirmação de close. Execução ainda pendente; não
  declarar esses cenários aprovados antes de rodar no pacote completo.

### 2026-10-30 — T-4A2C-SMOKE-SESSAO-REVISAO-VISUAL

- Smoke de sessão no executável passou nove grupos: 22 s/heartbeats e polling,
  pause/background, suspend/resume, blocked/close sem ack, frames precoces sem crash,
  endpoints parciais, alteração/reload/janela/quit e senha transitória, zero canais.
- Harness precisou recuperar foco nativo durante espera (o host o retirava),
  preservando prova separada de pausa real e mínimo de consultas. Sem burlar UI.
- Revisão de capturas encontrou texto legado de perfil sem sessão no detalhe e
  rodapé ambíguo; corrigidos, com foco de ações e quebra de texto longo. Novas
  capturas explícitas de temas/correção e novo pacote ainda necessários.
- Regressões base/perfis/HTTPS do pacote anterior desta integração passaram;
  AMQPS/matriz real em execução. Repetir no pacote final após correções visuais.

### 2026-10-30 — T-4A2C-MATRIZ-REAL-E-PROVENIENCIA

- Novo pacote com correções visuais: smoke de sessão passou novamente; base/Ajuda
  de 14 tópicos, perfis e HTTPS passaram. AMQPS/matriz real em execução sequencial.
- Primeira rodada real chegou a heartbeat/background; finally do relay verificou
  Set de sockets antes de todos os eventos close e mascarou erro anterior. Harness
  agora aguarda fechamento limitado, preserva erro original e recupera foco real
  nos trechos de foreground. Matriz ainda não declarada aprovada. Cleanup externo
  de container/rede/temporários foi confirmado mesmo nessa rodada.
- Teste adicional de corte de conexão estabelecida passou no adapter: um único
  evento AMQP_NETWORK, close não confirmado, zero sockets e sem evento repetido.
- Revisão do ASAR confirmou patch no main, preload somente require electron e
  ausência de fixtures/chaves. Acrescentada licença MIT original/aviso da alteração
  via BannerPlugin instalado, para preservar proveniência no bundle. Repackage e
  regressões finais necessárias; fonte original da biblioteca permanece com um hunk.
- Verificação limpa repetida com novo aviso/build; resultados em coleta.

### 2026-10-30 — T-4A2C-REVISAO-FINAL-DE-ESTADO

- Check ampliado passou 237 testes/31 arquivos + seis Node, cobrindo geração
  antiga, conexão entregue após disconnect e cota após recuperação. Instalação
  limpa repetida com aviso MIT passou e preservou lock.
- Matriz real 4.4.0 passou 26 verificações no pacote anterior; 4.3.6 em curso.
  API Management registra conexões de forma assíncrona: harness agora aguarda
  contagem exata em prazo limitado, em vez de leitura imediatamente após open.
- Rodada anterior deixou processo do harness com segundo relay aberto após
  asserção no primeiro cleanup. Identificado e encerrado somente esse processo
  próprio; nenhum container/rede/arquivo do usuário tocado. Cleanup dos relays agora
  usa allSettled e aguarda todos, mesmo diante de erro individual.
- Acrescentada prova de cortes simultâneos/recovery à próxima rodada real. Revisão
  removeu referência residual à ativação futura no guia; flow volta a unknown ao
  perder AMQP/suspender, sem reapresentar indicação antiga como atual. Próximo
  pacote final incorpora essas correções; repetir verificações pertinentes.

### 2026-10-30 — T-4A2C-DATAS-E-CRITERIOS

- Matriz anterior passou 26 verificações em cada broker real, com cleanup completo.
  Cenário simultâneo acrescentado à rodada final; não misturar contagens.
- Revisão do critério de atualidade: erro HTTPS recebe failedAt separado do último
  sucesso checkedAt, inclusive na primeira falha. UI/guia preservam essa distinção,
  sem promover dado antigo a autenticação disponível. DTO/guarda/teste acompanham.
- NFR sincronizado com A Accepted e implementação em verificação. Sem alteração de
  parâmetro, schema, TLS, pacote ou escopo. Novo pacote final será verificado.

### 2026-10-30 — T-4A2C-REGRESSAO-COMPLETA-ANTERIOR

- Rodada com guia/flow/cancelamento/foco passou: pacote, cinco smokes (base, perfis,
  HTTPS, AMQPS e sessão) e 27 verificações em cada broker 4.4.0/4.3.6, incluindo
  cortes simultâneos/recuperação sem renovar cotas. Zero canais/consumidores/filas
  e cleanup de recursos próprios confirmado; nenhum processo de harness restante.
- Check final passou 237 testes/31 arquivos + seis Node. A primeira asserção de
  failedAt foi inserida no teste manual de stop por contexto repetido; movida ao
  cenário TLS terminal e suíte repetida com sucesso. Sem mudar expectativa funcional.
- Novo pacote em execução para incorporar failedAt e seu texto no guia; resultados
  anteriores continuam distintos. Ao terminar, conferir ASAR/licença/hash e revisar
  capturas/links/working tree antes de apresentar conclusão. Sem commit/push.

### 2026-10-30 — T-4A2C-ENTREGA-PRONTA-PARA-REVISAO

- Pacote final com failedAt e guia correto passou cinco smokes sequenciais e
  **54 verificações reais**, 27 por RabbitMQ 4.4.0/4.3.6. Cortes individuais e
  simultâneos recuperaram sem reset de cotas; zero canais/filas/consumidores/
  conexões restantes, cleanup de container/rede/relay/temp confirmado. Sem harness
  restante. Imagens oficiais ficam em cache; nenhum recurso alheio removido.
- Check final **237 testes/31 arquivos + seis Node**, typecheck/lint/format/guia
  aprovados. Gate 30 sem crash e instalação limpa isolada aprovados; um hunk/hash
  exato, lock somente hasInstallScript da raiz, licença/proveniência no bundle.
- ASAR final 03ac0e8c251a088ec4ff794db9f15e285d3689214c36d9caeb1f01616f44db25,
  975117 bytes; 22 métodos, preload só require electron, patch/data de erro no
  bundle, sem fixtures/chaves/testes/ferramentas. Capturas dark/light/partial/zoom
  revisadas e guia/Ajuda 14 tópicos/12 campos sincronizados com README.
- AGENTS/estado/progresso/roadmap/M01/NFR/arquitetura/segurança/dependência/evidências
  sincronizados; 61 arquivos no recorte e 144 arquivos baseline fora dele conferidos
  até esta revisão, sem drift inesperado. Branch/HEAD ea116de/index vazio mantidos,
  assets e 9401448 preservados. Sem commit/push ou 4B.
- Limitações: macOS arm64, brokers de nó único; outros SOs/CPUs, cluster/HA, nativos/
  assistivas manuais, suspensão física, providers/CI remoto/releases não homologados.
- Próxima ação autorizada: apresentar entrega e solicitar aceite de conclusão e
  commit feat(connections): maintain broker session and bounded recovery.

### 2026-10-30 — T-4A2C-CONFERENCIA-FINAL

- docs:check e whitespace passaram; 41 Markdown/332 links relativos conferidos,
  nenhum alvo ausente. Hash do ASAR permanece idêntico ao executado nos testes.
- 61 arquivos do recorte registrados por hash em out/4a2c-final-review.json;
  144 baseline fora do recorte conferidos, sem drift. Nenhum processo do harness
  restante ou container de teste por label; index vazio e HEAD ea116de preservados.
- Revisão pronta para o proprietário. Não houve commit/push nem início da 4B.
  Aguardando aprovação de conclusão/commit exigida pelo fluxo do AGENTS.

### 2026-10-30 — T-4A2C-ACEITE-E-REGISTRO

- Pedido: “Aprovado” aceitou a conclusão apresentada da 4A.2C e autorizou o commit
  feat(connections): maintain broker session and bounded recovery.
- Retomada: AGENTS/PROJECTS/arquitetura/roadmap/estado/progresso e Git consultados;
  branch chore/modernization-app, HEAD ea116de e index vazio. Os 61 arquivos
  apresentados conferem integralmente com out/4a2c-final-review.json; ASAR final
  também idêntico, sem mudanças externas ao recorte.
- Escopo desta Task: registrar aceite, sincronizar somente documentação de estado,
  verificar guia/links/whitespace e criar o único commit aprovado. Não implementar
  funcionalidade adicional, repetir testes funcionais sem motivo, fazer push ou 4B.
- Resultados anteriores e limitações aceitos permanecem: 237 testes + seis Node,
  gate de 30, instalação limpa, package/cinco smokes e 54 checks reais. Não declarar
  nova execução funcional nesta sincronização documental.

### 2026-10-30 — T-4A2C-COMMIT-APROVADO

- Aceite sincronizado em oito documentos de governança/estado/evidências; todos
  os demais arquivos apresentados e o ASAR mantêm os hashes conferidos na revisão.
- Nesta Task, docs:check e whitespace passaram; 41 Markdown/332 links relativos
  conferidos, nenhum alvo ausente. Testes funcionais anteriores não foram repetidos.
- Registro coeso autorizado: feat(connections): maintain broker session and bounded
  recovery, na branch chore/modernization-app, com pai ea116de. Esta entrada integra
  o próprio commit da entrega; identificador verificável por git log -1.
- Próxima ação: aguardar instrução para preparar a etapa seguinte. Sem push ou 4B.

### 2026-10-30 — T-4B1-RETOMADA-E-PROPOSTA

- Pedido: “Continuar para a próxima etapa” inicia preparação/apresentação do
  contrato seguinte, conforme fluxo de aprovação; não aceita contrato inexistente.
- Retomada: AGENTS/PROJECTS/arquitetura/avaliação/roadmap/estado/progresso e Git
  consultados. Branch chore/modernization-app, HEAD aba792d, index e working tree
  inicialmente limpos; entrega anterior registrada, sem push.
- Escopo desta Task: inspecionar integração existente e fontes oficiais, delimitar
  primeiro incremento Management API e documentar contrato Proposed verificável.
  Sem código, dependências, brokers, build/smokes ou commits nesta preparação.
- Evidência inicial: HTTPS atual só faz whoami; sessão mantém vhost da URL AMQPS.
  FR-019/020 permanecem parciais. Planejar consultas de versão/vhosts antes de
  seleção entre vhosts ou administração de recursos; guia disponível preservado.
- Testes novos ainda não executados. Próxima ação: detalhar limites e critérios,
  sincronizar documentos de estado e apresentar proposta para aceite.

### 2026-10-30 — T-4B1-CONTRATO-PRONTO-PARA-ACEITE

- Contrato Proposed no roadmap: 14 campos, B1-D01–08 e dez critérios B1-01–10;
  três GETs, quatro métodos específicos (22 → 26), página de 100, corpo 256 KiB,
  deadline 10 s, uma consulta administrativa por janela, cancelamento/lifecycle.
- Gate inicial exige contratos/paginação/permissões reais em 4.4.0/4.3.6, mais de
  100 vhosts e cleanup próprio antes de UI. Visibilidade não autoriza AMQP;
  seleção/transição de vhost fica para contrato 4B.2. Sem pacote ou ADR novos.
- Somente AGENTS, PROJECTS e três documentos de roadmap/estado/progresso alterados;
  produto, lock, guia/Ajuda, assets, patch e barra macOS preservados. Index vazio,
  HEAD aba792d e branch mantidos. Nenhum commit/push ou broker executado.
- Verificações desta Task: npm run docs:check passou; git diff --check passou;
  41 Markdown/335 links relativos conferidos, nenhum alvo ausente. Revisão do
  contrato/diff e escopo de cinco arquivos concluída. Sem testes funcionais,
  build/package/smokes novos; resultados anteriores não homologam esta proposta.
- Fontes oficiais atuais consultadas, com limites de acesso por versão registrados
  no contrato. Nenhuma alteração de versão ou compatibilidade presumida.
- Próxima ação autorizada: apresentar contrato e solicitar aprovação de execução
  4B.1/B1-D01–08; conclusão/commit e 4B.2 continuarão com aceites separados.

### 2026-10-30 — T-4B1-AUTORIZACAO-E-INICIO

- Pedido “Autorizado” aceitou o contrato detalhado 4B.1/B1-D01–08/B1-01–10,
  incluindo gate real, implementação, documentação e verificações locais/isoladas.
  Sem nova dependência, 4B.2, conclusão/commit ou push antecipados.
- Retomada: AGENTS/PROJECTS/contrato/arquitetura/avaliação/estado/progresso e Git
  consultados. HEAD aba792d, branch chore/modernization-app, index vazio; cinco
  documentos da proposta preservados. Baseline de arquivos em out/4b1-start-baseline.json.
- Docker Engine 29.8.0 aarch64 disponível. Próxima tarefa: estender somente harness
  próprio para provar contratos/permissões/projeção/paginação nas versões fixadas.
- Nenhuma nova execução funcional concluída neste ponto. Produto/guia preservados
  até resolver o gate; divergência fora do contrato exige interrupção dependente.

### 2026-10-30 — T-4B1-GATE-PRIMEIRA-RODADA

- Harness real ganhou modo --management-gate sem lançar Electron, com usuários
  sintéticos management/monitoring/sem tag, 117 vhosts e mais de uma página.
- Primeira rodada nos dois brokers fixados: quatro verificações passaram e onze
  falharam por versão; formato/projeção/paginação e GET de vhost divergiram.
  Cleanup completo em ambas; sem canal/conexão/fila/consumidor do produto.
- Trabalho dependente main/IPC/UI interrompido conforme gate. Não atribuir falha
  à API antes de revisar transporte/harness e respostas controladas. Coletar
  status/shape e logs redigidos, sem senha ou cabeçalhos, para diagnóstico.
- Produto/guia/dependências continuam preservados; nenhuma aprovação funcional
  da 4B.1, package/smoke ou commit/push nesta rodada.

### 2026-10-30 — T-4B1-GATE-DIAGNOSTICO-E-DECISAO

- Diagnóstico real nas duas versões confirma: paginação retorna 500, inclusive
  sem projeção/disable_stats; logs mostram inject_dqt recebendo filtered_count.
  GET individual retorna 401 Not administrator user com senha válida para
  management/monitoring. `.` vira lista 200 e `..` redirect 301, crus/encoded.
- Administrator confirmou consultas individuais de nomes comuns/especiais. Lista
  sem paginação retorna 116 para management e 117 para monitor/admin, 28994/29242
  bytes, com metadados extras apesar de columns=name. Observação de fixture não
  homologa adapter/UI/capacidades nem custo em ambientes maiores.
- Gate original permanece reprovado: quatro cenários passaram/onze falharam por
  versão, com 48 respostas diagnósticas por versão na rodada final. Relatórios
  e logs separados em out; cleanup completo, sem aplicação Electron lançada.
- Check inicialmente parou no lint por diagnóstico inserido no escopo de startup;
  movido ao gate, execução real/check repetidos. npm run check passou: 237 testes
  em 31 arquivos + seis Node, typecheck/lint/formatação/guia. Gate não virou sucesso.
- ADR-0009 Proposed/evidências preparados: A recomenda mudar explicitamente o
  recorte para lista completa 200/256 KiB, sem paginação/GET individual, presença
  do vhost atual no snapshot e três novos métodos (25 total). B investiga outro
  patch de broker; C entrega apenas versão. Nenhuma alternativa aplicada.
- Trabalho dependente suspenso conforme contrato; produto/guia/lock/assets/patch
  preservados. Sem nova dependência, package/smoke/broker do usuário, commit/push.
- Próxima ação: revisar/sincronizar estado e apresentar decisão concreta para
  aprovação antes de retomar trabalho 4B.1 dependente.

### 2026-10-30 — T-4B1-GATE-REVISAO-PARA-DECISAO

- Revisão final: docs:check e whitespace passaram; 43 Markdown/351 links relativos
  sem alvo ausente. Oito ADRs Accepted e somente 0009 Proposed, sem alterar decisões
  anteriores. Contrato original preserva parâmetros aceitos e registra gate reprovado.
- Onze caminhos no recorte (incluindo cinco documentos prévios da proposta,
  extensão do harness, evidências/ADR/NFR/arquitetura/segurança). Baseline confirma
  src, guia/Ajuda, manifesto/lock, assets, misc/barra e tools/patches inalterados.
- ASAR anterior permanece idêntico: 03ac0e8c251a088ec4ff794db9f15e285d3689214c36d9caeb1f01616f44db25.
  Não foi reempacotado nem recebe as consultas propostas. Index vazio e HEAD aba792d.
- Docker ps/network por label bunnies.test sem recurso restante; relatórios das
  duas versões confirmam cleanup. Nenhum Electron/harness deixado em execução.
- Entrega revisável: evidências da falha e ADR-0009 A recomendada, com alternativas
  e regras concretas de retomada após aceite/gate. Não é conclusão da 4B.1.
  Próxima ação: solicitar decisão explícita; sem commit/push/4B.2 ou aplicação de A.

### 2026-10-30 — T-ADR0009-A-AUTORIZACAO

- Pedido “Autorizado” aceitou aplicar/testar A da ADR-0009 e retomar 4B.1 somente
  após gate revisado aprovado. Recorte: dois GETs, lista completa 200/256 KiB,
  visibilidade exata do vhost atual e três métodos novos (25 total).
- AGENTS/PROJECTS/ADR/arquitetura/avaliação/roadmap/estado/progresso e Git relidos.
  HEAD aba792d/branch chore/modernization-app, index vazio; onze caminhos da
  revisão anterior conferidos por hash, sem alteração externa.
- Autorização inclui adapter/gate/testes isolados e retomada condicional já
  delimitada. Sem dependência/versão nova, alteração ADR-0008, conclusão/commit,
  push ou 4B.2. Preservar histórico da falha original.
- Próxima ação: implementar transporte/validação limitados e provar os contratos
  reais de A, incluindo 200/201, antes da UI. Testes novos ainda não executados.

### 2026-10-30 — T-ADR0009-A-GATE-APROVADO-E-RETOMADA

- Adapter HTTPS/validação implementados sem novo pacote; gate compila esse mesmo
  código em diretório temporário com Webpack instalado, removido no finally.
- Gate A passou **12 verificações por versão, 24 total**, em 4.4.0/4.3.6 reais:
  management 200 aceitos, monitor 201 recusados, lista monitor após remoção própria
  200/negado visível, nomes exatos, sem tag negado, prefixo/allowlist e limites/
  compressão/cancelamento. Zero canais/conexões/filas/consumidores e cleanup completo.
- Primeira tentativa manteve fixture antiga de 117 em vez de 201; corrigida sua
  contagem. Segunda esperou callback do servidor antes do evento close do socket;
  cleanup agora aguarda todos os close antes de conferir Set. Rodada repetida com
  sucesso, sem relaxar asserções. Registros da falha original paginada preservados.
- 13 testes novos do transporte passaram, incluindo deadline total real de 10 s,
  TLS/hostname/expiração, formatos/limites/status, cancelamento e sanitização.
- Typecheck inicial apontou narrowing da guarda DTO; ajustado para Record após
  validação de objeto. Check integrado ainda pendente, não declarar aprovação.
- Conforme item 8 da ADR-0009 aceita, retomar serviço de sessão/IPC/UI/guia 4B.1.
  Sem escrita de produto, troca de vhost, nova dependência, commit/push ou 4B.2.

### 2026-10-30 — T-4B1-INTEGRACAO-E-GUIA

- Após gate A aprovado, sessão expõe contexto administrativo somente no main;
  serviço limita uma consulta/deadline, revisão/origem/geração e cancelamento.
  IPC/preload integrado com três operações específicas e DTOs fechados (25 total).
- Painel de Conexões implementa consultas manuais, lista completa/visibilidade,
  datas separadas/falha/desatualizado, foco e cancelamento em navegação/background.
  Não altera vhost/perfil/AMQPS ou cotas da sessão. Dois GETs apenas.
- Guia canônico/Ajuda ganhou tópico administrativo (15 tópicos; mesmos 12 campos),
  README/Sobre sincronizados; Markdown gerado. Sem funcionalidade futura disponível.
- Unidade integrada passou 265 testes/36 arquivos; tipo/lint corrigidos para mocks,
  ordenação da allowlist e fronteira de import dos testes. Check/package completos
  e smoke administrativo novo em validação; ainda não declarar esses resultados.
- Harness administrativo verifica executável; matriz real passa a incluir leitura
  no produto e preservação de sessão. Nenhum pacote/dependência/schema novo.
- Próxima ação: check/pacote, seis smokes sequenciais e matriz real no mesmo ASAR,
  revisão visual/segurança/docs. Sem commit/push/4B.2.

### 2026-10-30 — T-4B1-SMOKE-PAINEL-E-REVISAO

- Smoke administrativo passou oito grupos no primeiro pacote integrado com foco
  corrigido; cancelamento/permissão/201/stale/background/navegação/Ajuda/sessão e
  ausência de escrita de perfil/rede renderer verificados em macOS arm64.
- Primeira execução revelou foco retornando enquanto botão ainda disabled;
  substituído microtask por layout effect após commit React. Check/package repetidos
  e smoke passou; não relaxar asserção de foco no executável.
- Capturas revisadas: tema escuro não tinha sido selecionado explicitamente e
  zoom capturado antes de layout estabilizar. Harness agora força tema/zoom e
  captura nativa após quadros; revalidar, sem declarar dark/zoom anteriores aprovados.
- Ajustado texto residual da navegação e espaçamento do painel; novo pacote e
  regressões finais necessários. Base smoke interrompeu na espera de resize apesar
  de tamanho nativo correto; adicionar foco nativo/medidas de renderer à investigação,
  preservando asserções. Demais smokes/matriz desse pacote não executados ainda.

### 2026-10-30 — T-4B1-PACOTE-E-REGRESSOES

- Check final até este bloco passou 265 testes/36 arquivos + seis Node; pacote
  macOS arm64 passou. Ajuste do texto exigiu atualizar a expectativa legada de
  destinos indisponíveis; suíte repetida com sucesso, sem alterar critérios.
- Seis smokes sequenciais passaram no mesmo executável: painel (oito grupos),
  base/Ajuda/segurança, perfis, HTTPS, AMQPS e sessão (dez grupos). Foco nativo
  no harness resolveu espera de resize sem relaxar medidas/asserções. Nenhum
  bypass/proteção de produto alterado. Guias/Ajuda 15 tópicos/12 campos.
- Dark/light/zoom 200% revisados após seleção explícita e captura estável/nativa;
  produção distinguida, conteúdo legível e sem overflow horizontal global.
- ASAR em teste: 5cac9e219e51177c26c920db87ffbd8c3a520d26c939ba12b4818528fdbbb194,
  998978 bytes, 15 entradas. Patch ADR-0008/MIT/proveniência presentes, preload só
  require electron, três métodos administrativos, sem fixtures/testes/keys.
- Matriz real 4.4.0 passou 30 verificações e cleanup completo; 4.3.6 em execução.
  Não declarar a matriz final antes de concluir. Sem mudança de dependências,
  commit/push ou 4B.2. Próximo bloco: concluir matriz e revisão documental/Git.

### 2026-10-30 — T-4B1-REVISAO-DE-ENUMS-E-PACOTE-FINAL

- Matriz do pacote anterior passou 30 verificações em cada versão real, 60 total,
  cleanup completo. Resultados preservados como intermediários após revisão.
- Revisão encontrou coerção String em enums do parser/guarda administrativa:
  valores boxed/coercíveis poderiam passar por enum apesar de não serem string.
  Agora exige tipo string antes da allowlist; teste prova que não executa coerção.
  Sem ampliar comandos, vhosts ou permissões.
- Check atualizado passou 266 testes/36 arquivos + seis Node; package passou.
  Teste de guarda ajustado para isolar especificamente matrix boxed, sem campos
  extras que causassem recusa por outro motivo; alvo repetido separadamente.
- Nova rodada sequencial dos seis smokes e da matriz real iniciada no pacote final.
  Não atribuir a ele os resultados do ASAR intermediário 5cac9e...; registrar
  hash/evidências próprios ao concluir. Sem commit/push/4B.2.

### 2026-10-30 — T-4B1-ENTREGA-PRONTA-PARA-REVISAO

- Pacote final passou os seis smokes sequenciais e **60 verificações reais**,
  30 em cada 4.4.0/4.3.6, incluindo consultas no executável, preservação da sessão,
  TLS/permissões/vhosts/heartbeat/cortes/recuperação/encerramento. Cleanup completo;
  zero canais/filas/consumidores/conexões restantes. Gate A de 24 checks separado.
- Check final: **266 testes/36 arquivos + seis Node**, typecheck/lint/format/guia
  aprovados; alvo de guarda refinado repetido com três testes aprovados.
- ASAR final **cdaecf532c9e14e01c3ca894aa9cd705f6784d7a04201837096c9592e3b29862**,
  999017 bytes, 15 entradas; guarda estrita/25 métodos/patch/MIT presentes,
  preload só require electron, sem fixtures/keys/tools/testes. Intermediários
  guardam hashes/resultados próprios; não confundir com entrega final.
- Revisão visual dark/light/zoom 200%, teclado/foco, guia/Ajuda 15 tópicos/12 campos
  e comportamento de produção concluída. Produto faz dois GETs manuais somente,
  200/256 KiB, sem seleção de vhost, escrita, persistência de resposta ou segredo.
- Documentação especializada/operacional sincronizada; nove ADRs Accepted como
  decisões, sem equivaler a homologação universal. Limitações de outros alvos/HA/
  nativos/assistivas/suspensão física/providers/releases permanecem.
- Próxima ação: revisão final de links/Git/hashes e apresentar para aprovação de
  conclusão/commit feat(management): add bounded broker information and vhost reads.
  Sem commit/push/4B.2 ou recurso administrativo adicional.

### 2026-10-30 — T-4B1-CONFERENCIA-FINAL

- docs:check e whitespace passaram; **44 Markdown/361 links relativos** conferidos,
  nenhum alvo ausente. Guia tem 15 tópicos e os 12 campos/descritivos de perfil
  preservados (há outros cinco descritores de módulos, sem formulários novos).
- **46 arquivos** no recorte; 175 arquivos baseline fora dele conferidos sem drift.
  Dependências/lock, assets/misc/barra nativa, política de segurança, workflows e
  patch ADR-0008 preservados. HEAD aba792d/branch mantidos, index vazio.
- ASAR final permanece idêntico ao executado; seis smokes e 60 checks reais finais
  confirmados, ambos brokers com cleanup. Docker por label sem container/rede
  restante e nenhum processo de harness correspondente; imagens seguem em cache.
- Revisão pronta para proprietário, sem commit/push. Próxima ação autorizada:
  apresentar resultados e solicitar conclusão/commit próprio; 4B.2 não autorizada.

### 2026-10-31 — T-4B1-ACEITE-E-REGISTRO

- Pedido “Autorizado” respondeu à solicitação explícita de conclusão e commit
  feat(management): add bounded broker information and vhost reads, aceitando a
  entrega/limitações apresentadas da 4B.1. Não autoriza push ou próxima etapa.
- Retomada: AGENTS/PROJECTS/arquitetura/avaliação/roadmap/estado/progresso e Git
  consultados. Branch chore/modernization-app, HEAD aba792d e index vazio.
  Todos os 46 arquivos conferem exatamente com out/4b1-final-review.json; ASAR
  final idêntico ao apresentado, sem alteração externa ao recorte.
- Escopo desta Task: sincronizar aceite somente em documentação de estado,
  verificar guia/links/whitespace e registrar o único commit autorizado.
  Não alterar produto/guia, executar brokers, reempacotar ou ampliar funcionalidades.
- Resultados anteriores aceitos: 266 testes + seis Node, gate A de 24, package/
  seis smokes e 60 checks reais. Não declarar nova execução funcional nesta Task.

### 2026-10-31 — T-4B1-COMMIT-APROVADO

- Aceite sincronizado em 12 documentos de estado/requisitos/módulos/evidências;
  produto, testes, guia/Ajuda e ASAR conservam hashes da entrega apresentada.
- Nesta Task, docs:check e whitespace passaram; 44 Markdown/361 links relativos
  conferidos, nenhum alvo ausente. Testes funcionais anteriores não repetidos.
- Registro coeso autorizado: feat(management): add bounded broker information and
  vhost reads, na branch chore/modernization-app, com pai aba792d e exatamente os
  46 arquivos revisados. Esta entrada integra o próprio commit; identificador
  verificável por git log -1. Conferir commit/parent/árvore após gravação.
- Próxima ação: aguardar instrução para preparar etapa seguinte, sem push,
  preparação/execução automática da 4B.2 ou nova implementação.

### 2026-11-28 — T-8A-PRONTA-PARA-REVISAO

- A retomada conferiu `main`, HEAD `2171a80` e preservou as alterações locais da
  8A. O gate repetido após incluir filas homônimas passou sete verificações em
  cada RabbitMQ 4.4.0/4.3.6, com cleanup confirmado.
- A integração implementa leitura única da página 1/100, resumo com cobertura,
  cadência mínima de 5 s, IPC nomeado, estado/cancelamento da tela e limpeza de
  snapshots em perda de autorização ou sessão. Guia/Ajuda e módulos foram
  atualizados. A revisão encontrou e corrigiu retenção de dados após resposta
  incompatível, com testes de regressão.
- `npm run check` passou com 339 testes/44 arquivos, seis testes Node, typecheck,
  lint, formato e docs:check. `npm run package` passou para macOS arm64.
- Os 14 smokes sequenciais passaram no mesmo ASAR; o smoke base também conferiu
  Visão geral sem sessão, foco, temas e 200% sem overflow horizontal. A matriz
  passou **33 checks em cada versão**, incluindo leitura real da Visão geral,
  preservação de sessão, TLS, troca de vhost e cleanup.
- ASAR `9f0342eca41b95b9255bf4da42982645a787542788c71a2cc93cc878a68bc238`,
  1.156.960 bytes. Docker não tem containers/redes com label `bunnies.test` após
  cleanup. Validação limitada a macOS arm64 e brokers de nó único; manual OS,
  leitores de tela, outros alvos/CPUs, cluster/HA e release seguem pendentes.
- `git diff --check` passou. Nenhuma dependência, lock, asset ou arquivo alheio
  foi alterado. Próxima ação: apresentar para aceite da conclusão, sem commit,
  push ou etapa seguinte até autorização própria.

### 2026-11-28 — T-8A-REVALIDACAO-FINAL

- Revalidação após a primeira tentativa revelar perda transitória de foco nativo:
  restaurado o harness original, `sessions.cjs` passou 10 grupos e cleanup;
  `management.cjs` passou oito grupos. Não foi relaxada nenhuma asserção de foco.
- Smoke do pacote passou novamente com Ajuda offline, segurança, Visão geral sem
  sessão, foco, temas e zoom 200%. Também passaram em sequência filas, declaração
  de filas, purge, exchanges, declaração de exchanges, bindings e publicação.
  Os smokes de perfis, HTTPS e AMQPS haviam passado no mesmo pacote; total de
  14 smokes de regressão aceitos para o recorte 8A.
- Matriz do executável repetida: 33 checks em RabbitMQ 4.4.0 e 33 em 4.3.6;
  cleanup confirmado em ambos. `npm run check`: 339 testes/44 arquivos, seis
  testes Node, typecheck, lint, formato e docs:check passaram. `git diff --check`
  passou; nenhum container ou rede com label `bunnies.test` restou.
- SHA-256 lido diretamente do ASAR usado na rodada: `9f0342eca41b95b9255bf4da42982645a787542788c71a2cc93cc878a68bc238`,
  1.156.960 bytes. Corrigido o valor previamente registrado nas evidências.
- Escopo e limites 8A inalterados. Próxima ação: apresentar a conclusão ao
  proprietário; sem commit, push ou etapa 5 até aceite explícito.

### 2026-11-28 — T-8A-ACEITE-E-COMMIT

- O proprietário respondeu “Aprovo” à apresentação final, aceitando a conclusão
  da 8A e autorizando o commit local `feat(dashboard): add vhost overview`.
- O recorte aprovado contém 44 caminhos da 8A, incluindo implementação, testes,
  guia/Ajuda, evidências e estado do projeto. Verificações aceitas: check 339/44
  arquivos + seis Node; gate 7 por broker; 14 smokes; matriz 66 (33 por versão);
  ASAR macOS arm64 `9f0342eca41b95b9255bf4da42982645a787542788c71a2cc93cc878a68bc238`.
- Esta entrada acompanha o commit. Próxima ação: aguardar instrução, sem push,
  merge ou etapa posterior autorizados.
