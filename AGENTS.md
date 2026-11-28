# Bunnies — instruções operacionais

## Leitura obrigatória e histórico vivo

Ao ler este AGENTS, **ler também [PROJECTS_STATUS.md](PROJECTS_STATUS.md) antes de
iniciar qualquer Task, alteração ou fase**. Esse arquivo é o histórico vivo do
projeto: consultar estado atual, tarefas concluídas/pendentes, decisões, aprovações
e testes executados antes de agir.

**Atualizar PROJECTS_STATUS.md em toda Task/fase/alteração/atualização**: registrar
o início e o escopo autorizado; ao alterar a execução ou concluir um bloco de
trabalho, acrescentar o que mudou, decisões, testes realmente executados, limitações
e próxima ação. Preservar entradas históricas, mantendo o resumo atual sincronizado
com current-stage/progress. Não declarar teste aprovado sem execução nem registrar
segredos. Atualizar também ao preparar/registrar commits e ao retomar a sessão.

Guia do usuário e Ajuda devem acompanhar cada funcionalidade ou mudança de
formulário. Manter uma fonte única de conteúdo e verificar sincronização com o
Markdown linkado ao README; não documentar funcionalidade futura como disponível.

## Projeto e escopo

Bunnies é uma aplicação exclusivamente desktop para administração e observabilidade
do RabbitMQ em Windows, Linux e macOS. Preservar nome, identidade visual, licença e
histórico. Aplicação web, SaaS e backend hospedado próprio estão fora do escopo.
Consultar a [visão do produto](docs/00-overview/product-vision.md).

## Stack, arquitetura e estrutura

- **Stack aprovada:** Electron, React e TypeScript, com Forge/Webpack e modernização
  incremental. As versões da matriz estão aceitas para validação, ainda não homologadas.
- Arquitetura e cenários estão na
  [avaliação tecnológica](docs/03-architecture/technology-evaluation.md) e na
  [arquitetura](docs/03-architecture/architecture.md).
- Detalhar a estrutura física de código no contrato de implementação. O
  [inventário](docs/01-audit/repository-inventory.md) descreve a estrutura existente.
- Organizar por responsabilidades e funcionalidades; evitar dependências
  circulares, camadas artificiais e abstrações sem benefício concreto.
- Os nove [ADRs](docs/03-architecture/architecture.md) estão Accepted. Os status são
  Proposed, Accepted, Superseded ou Rejected. Somente Accepted
  registra decisão arquitetural aprovada explicitamente pelo proprietário.

## Convenções e segurança

- Seguir as convenções existentes: dois espaços em JS/TS/JSON, nomes claros,
  interfaces explícitas, composição e tratamento de erros. Novas regras de tooling
  devem seguir o planejamento aprovado e a autorização da etapa de implementação.
- Documentação em português; identificadores e mensagens de commit em inglês.
- Nunca persistir senhas/tokens em texto puro nem registrar segredos em logs.
- Não desabilitar validação TLS; validar entradas e fronteiras IPC.
- Exigir confirmação clara de operações destrutivas e identificar produção.
- Não prometer inspeção de mensagens sem efeitos colaterais. Consultar o
  [MVP aprovado](docs/02-requirements/mvp-scope.md).
- Os [riscos identificados](docs/01-audit/technical-debt.md) continuam abertos até
  implementação e verificação; documentação não os resolve.

## Testes e definição de pronto

Executar verificações pertinentes ao escopo autorizado e registrar resultados
reais e limitações. Testes destrutivos somente em brokers isolados provisionados
pelo harness. A Etapa 2A foi implementada, verificada e aprovada. Não iniciar
integração RabbitMQ. A resposta “Autorizado” aprovou executar o contrato da 2B,
incluindo as verificações locais e dependências necessárias. A conclusão da 2B e
seu commit foram posteriormente aprovados por “Aprovado”. A resposta “Autorizo”
aprovou executar a 3A documental/visual; não alterar código, dependências ou assets.
A resposta posterior “Aprovado” aceitou D3A-01–08, a conclusão da 3A e seu commit;
não autorizou executar a 3B.
A resposta seguinte “Sim” autorizou executar o contrato da 3B apresentado após
`c215004`, incluindo verificações e artefatos locais. Não autoriza conclusão/commit
da 3B nem a execução da 4A.
A resposta posterior “Aprovado” aceitou a conclusão da 3B e autorizou seu commit
`feat(desktop): implement application shell and themes`, mantendo as limitações
registradas. Não autoriza executar a 4A ou suas subetapas.
A [estratégia de testes](docs/07-testing/test-strategy.md) e o
[modelo de segurança](docs/08-security/security-model.md) estão aprovados como planos,
sem homologação. Limites e metas aprovados têm fonte única nos
[requisitos não funcionais](docs/02-requirements/non-functional-requirements.md).

Uma entrega pronta para revisão exige escopo implementado, verificações aplicáveis,
revisão técnica, documentação sincronizada, critérios de aceitação atendidos e
problemas conhecidos registrados. A conclusão depende da aprovação do proprietário.

## Aprovação e Git

1. Verificar branch e working tree; preservar alterações existentes.
2. Apresentar o contrato da etapa e aguardar aprovação explícita antes de escrever.
3. Implementar apenas o escopo autorizado. Decisões significativas não previstas
   exigem nova aprovação antes do trabalho dependente.
4. Apresentar resultados, verificações e documentação para aprovação de conclusão.
5. Somente após essa aprovação, registrar commit coeso com Conventional Commits.
6. Não avançar à etapa seguinte sem autorização específica. Silêncio não é aprovação.

Não criar branches sem autorização, reescrever histórico, executar force push ou
fazer push automaticamente. A Etapa 1A foi autorizada na branch existente
`chore/modernization-app`; sua conclusão e seu commit foram aprovados pelo
proprietário na resposta “Aprovado”, registrados em `c292b35`.
A resposta posterior “Autorizado” permitiu a Etapa 1B documental. Após a apresentação,
“Aprovado” aceitou explicitamente ADRs 0001–0007, MVP, requisitos/limites e conclusão,
autorizando o commit da 1B. A resposta posterior “Autorizado” aprovou o contrato da 2A, incluindo instalação
e verificações que geram artefatos locais. Após a apresentação dos resultados,
“Sim” aprovou a conclusão da 2A e autorizou o commit
`chore(setup): modernize desktop development foundation`. Esse aceite não autorizou a 2B. A resposta posterior “Autorizado” aprovou o
contrato próprio da 2B. Após a apresentação dos resultados, “Aprovado” aceitou
sua conclusão e autorizou `fix(desktop): secure Electron process boundaries`,
sem autorizar a execução da 3A.

## Estado e retomada

- Etapa atual: **8A — Visão geral do vhost e atualização limitada**, concluída e aprovada.
- Última etapa concluída e aprovada: **8A — Visão geral do vhost e atualização limitada**.
- Última entrega registrada: `feat(dashboard): add vhost overview` em `main`; hash verificável por `git log -1`.
- Mudança da barra macOS em `9401448` preservada.
- Próxima ação: aguardar instrução do proprietário; sem push ou próxima etapa autorizados.

Ao retomar, ler este arquivo, [PROJECTS_STATUS.md](PROJECTS_STATUS.md), a avaliação tecnológica, o
[roadmap](docs/05-roadmap/roadmap.md), o [estado atual](docs/05-roadmap/current-stage.md)
e o [progresso](docs/05-roadmap/progress.md). Verificar Git, identificar a última
aprovação e continuar apenas o trabalho autorizado. Não reiniciar o planejamento
nem inferir autorização de uma lista de pendências.

Referências adicionais: [análise do legado](docs/01-audit/legacy-analysis.md),
[dependências](docs/01-audit/dependency-audit.md) e
[índice dos módulos](docs/04-modules/module-index.md).

Comandos e regras de tooling: [desenvolvimento](docs/06-development/coding-standards.md).
Resultados reais e limitações: [evidências da 2A](docs/07-testing/foundation-2a.md).
Instalação/check/package/smoke local foram verificados em macOS arm64; isso não
homologa os demais alvos. A fronteira implementada na 2B e seus limites estão nas
[evidências da 2B](docs/07-testing/desktop-boundary-2b.md).

Estrutura desktop atual: `src/main` (janela, IPC e políticas), `src/preload`
(ponte mínima), `src/shared` (contratos sem Node/React); UI preservada em renderer
e misc. Restrições de import estão no lint, não substituem as verificações no main.
Nunca restaurar acesso direto a clipboard, IPC genérico ou URLs arbitrárias na ponte.

Após a apresentação da 2B surgiram cinco alterações locais em assets (três arquivos
versionados e dois novos logotipos). Preservá-las fora do commit da 2B; não revertê-las
nem inferir que já integraram o pacote testado. Ver o estado atual para retomada.

Na retomada da 3A, o Git estava limpo em `39234fa` (commit posterior de logos); a
entrega da 2B está em `a550731`. Os cinco assets antes pendentes agora estão
versionados. A 3A pode inspecioná-los e referenciá-los em mockups, sem editá-los.

Design aprovado na 3A: [navegação](docs/03-architecture/navigation.md),
[design system](docs/03-architecture/design-system.md) e
[mockups/verificações](docs/03-architecture/ui-proposals/README.md). D3A-01–08 estão
Accepted; isso não implementa o design. Aplicar tokens/layouts exige o contrato e
a autorização próprios da 3B. Dados fictícios permanecem restritos a documentação/testes.

A 3B foi autorizada por “Sim”. Interface base em `src/renderer/shell`, `pages` e
`components`; tema em `src/providers/ThemeMode.tsx` e CSS externo --bn-. Só o enum
de preferência vai ao storage do renderer; nunca perfis, credenciais ou payloads.
Na 3B, preservaram-se URL fixa e ponte de oito métodos; a ampliação 4A.1 está
descrita abaixo. Shell inicial sem sessão; não
instalar fixtures de broker como dados de produto. [Resultados e limites da 3B](docs/07-testing/interface-3b.md).
82 testes e package/smoke locais passaram; não homologa outros SOs/CPUs ou WCAG.
Teclado do menu nativo de tema ainda exige revisão manual; o aceite da conclusão
não homologa essa interação. No encerramento da 3B, seu commit foi autorizado por
“Aprovado”, sem implementação 4A naquele aceite. A autorização posterior da 4A.1
e seu recorte vigente estão descritos abaixo.

## Autorização vigente — 4A.1

Após a proposta registrada em `eb535d7`, o proprietário respondeu **“Autorizo”**.
Está autorizada a execução do contrato 4A.1 no roadmap: perfis locais, JSON,
segredo em memória/proteção condicionada e IPC nomeado, com testes isolados.
A ponte de oito métodos pode receber as operações explícitas previstas nesse
contrato, mantendo as proteções 2B. Não conectar a brokers, instalar dependências,
avançar à 4A.2 ou realizar commit sem aprovação de conclusão.

Implementação 4A.1: `src/main/profiles` mantém JSON/revisões/fila e senha transitória;
`src/shared/profiles.ts` define DTOs; `bunnies:profiles` tem handler próprio com a
mesma autoridade 2B. A ponte agora tem **12 métodos explícitos**, quatro de perfis
mais oito desktop. A instrução histórica de preservar oito métodos na 3B foi
ampliada pelo contrato autorizado da 4A.1; nunca expor invoke/send genéricos.
`Connections.tsx`/`ProfileForm.tsx` substituem o estado vazio; selecionar não ativa
sessão. Gate de safeStorage permanece fechado em todos os alvos. Não habilitar por
UI/CLI nem inferir proteção assíncrona de backend síncrono. [M01](docs/04-modules/01-connection-manager.md)
e [evidências 4A.1](docs/07-testing/profiles-4a1.md). Após package, executar o smoke
base e `node tools/testing/profiles.cjs` sequencialmente, usando somente dados temporários.

O proprietário respondeu **“Aprovado!”** após a apresentação da 4A.1, aprovando
sua conclusão e o commit `feat(connections): implement local profiles and transient credentials`.
Mantêm-se os gates/limitações apresentados; não autoriza a 4A.2. A solicitação
adicional de histórico vivo e documentação/Ajuda terá entrega própria.

## Conclusão DOC.1 aprovada

O proprietário respondeu **“Aprovado”** à solicitação de conclusão DOC.1 e do commit
`feat(help): add offline user guide and project status tracking`. Aceite registrado
no PROJECTS/estado/evidências; limitações mantidas. Registrar somente a entrega
apresentada e a sincronização documental do aceite. Não repetir implementação,
fazer push ou iniciar 4A.2 sem autorização própria. Guia e histórico permanecem
obrigações de toda Task posterior.

## Preparação da próxima etapa

Após DOC.1 em `66183f7`, o pedido “Pode seguir para a próxima etapa” iniciou a
preparação do contrato 4A.2A (CA personalizada/teste HTTPS). O contrato detalhado
foi inicialmente Proposed no roadmap; o aceite posterior abaixo autorizou A e
seus sub-limites. B/C continuam dependentes de contratos próprios. Registrar toda
Task no PROJECTS; guia acompanha apenas o comportamento implementado.

## Autorização vigente — 4A.2A

Após apresentar o contrato detalhado no roadmap, o proprietário respondeu
**“Autorizo”**. Estão aprovados para implementação os limites/CA/schema/teste HTTPS
desse contrato, usando APIs instaladas e testes isolados. Atualizar PROJECTS e guia.
Permite ampliar IPC com operações específicas; preservar autoridade/CSP/sandbox.
Não inclui AMQP/sessão ativa, persistência de senha, novas dependências ou push.
Não registrar commit antes de aprovação de conclusão.

Implementação 4A.2A: a ponte agora tem **16 métodos específicos**, incluindo
selectProfileCa/discardProfileCa/testProfileHttps/cancelProfileHttpsTest em canal
bunnies:connections. A regra histórica de 12 métodos foi ampliada por esse contrato.
Nunca expor URL/path/header/senha recuperada. JSON v2 preserva leitura v1 e backup
exato em gravação explícita; tokens CA expiram por janela e não voltam como PEM.
Node probe só faz whoami no perfil salvo, TLS validado, sem sessão/AMQP; policy
Chromium/CSP preservada. Rodar check, package e smokes base/perfis/https em sequência.
[Evidências 4A.2A](docs/07-testing/https-4a2a.md); Docker sem daemon limita RabbitMQ
real. Guia e PROJECTS devem acompanhar este e todos os incrementos.

## Conclusão 4A.2A aprovada

O proprietário respondeu **“Aprovado”** à solicitação explícita de conclusão e do
commit `feat(connections): add custom CA and HTTPS authentication tests`.
Conferidos os 58 arquivos apresentados e o ASAR antes da sincronização documental
do aceite. Resultados/limitações apresentados permanecem válidos; não ampliar a etapa.
Uma alteração posterior em `misc/window/components/Titlebar/index.tsx` é trabalho
local adicional: preservar fora desse commit, sem reverter ou presumir homologação.
Não fazer push nem iniciar 4A.2B/C sem seus contratos/autorizações próprios.

## Preparação vigente — 4A.2B

O pedido “Continue as etapas” após o commit 966b4a2 autoriza preparar/apresentar
o próximo contrato. [Roadmap](docs/05-roadmap/roadmap.md): teste AMQPS explícito
sem sessão, amqplib 2.2.0 proposto, TLS/vhost/deadline/cleanup, IPC e guia/testes.
Aguardar aceite desse contrato antes de instalar dependência ou modificar código.
Não confundir proposta com recurso disponível no guia/Ajuda.

O proprietário registrou a mudança da barra de título em 9401448; Git estava limpo
na retomada. Preservar esse comportamento e revalidar smokes por plataforma no
incremento autorizado; o pacote anterior não contém essa mudança. Atualizar
PROJECTS a cada Task. 4A.2C continua dependente de contrato/autorização próprios.

## Autorização vigente — 4A.2B

Em 2026-10-29, após o contrato detalhado, o proprietário respondeu **“Autorizo”**.
Está aprovada a implementação do teste AMQPS/vhost, amqplib 2.2.0 exato,
parâmetros/IPC/UI/guia e verificações locais/isoladas do contrato. A preparação
anterior Proposed foi aceita por essa resposta. Preservar 9401448 e proteções.
Atualizar PROJECTS em cada Task. Não inclui sessão/4A.2C ou commit/push antecipados.

Implementação 4A.2B: ConnectionTestService coordena HTTPS/AMQPS por janela;
amqplib/callback_api somente no main, ponte com 18 métodos específicos. Parser de
vhost puro compartilhado com UI; sem schema novo. Validar check/package e smokes
base/perfis/HTTPS/AMQPS sequenciais; preservar políticas e não criar sessão/canais.

[Evidências 4A.2B](docs/07-testing/amqps-4a2b.md): 216 testes/check, package e quatro
smokes passaram em macOS arm64; na apresentação inicial, Docker estava sem daemon. Guia/Ajuda
sincronizados; menu nativo manual/outros alvos/providers/releases não homologados.
Não registrar commit antes do aceite da conclusão apresentada.

## Complemento autorizado — RabbitMQ real na 4A.2B

Após a apresentação, o proprietário pediu “Faça o teste com o rabbitmq real, o
docker já está ativado”, seguido de “Continue”. Docker Engine 29.8.0 disponível;
`tools/testing/rabbitmq-real.cjs` passou com **20 verificações em cada 4.4.0/4.3.6**
real de nó único, imagens oficiais arm64 executadas por digest, HTTPS/AMQPS/TLS,
vhosts/recusas/cancelamento/prazo e cleanup. Mesmo ASAR apresentado, sem alteração
de produto. Ver [evidências](docs/07-testing/amqps-4a2b.md) antes de repetir.

Harness só provisiona recursos próprios (labels/namespace, portas loopback, senhas
geradas em memória e hashes nas definições), sem aceitar broker arbitrário. Remove
container/rede/certificados/userData no finally; imagens ficam em cache. Os 40 checks
são integração adicional, separados dos 216 testes. Não homologa cluster/HA, outros
SOs/CPUs, recursos futuros ou release. Conclusão/commit 4A.2B ainda exigem aceite;
não avançar à 4A.2C ou fazer push. PROJECTS registra também falhas/ajustes do harness.

## Conclusão 4A.2B aprovada

Em 2026-10-30, “Aprove a 4A.2B, e siga para a próxima etapa” aceitou conclusão e
commit `feat(connections): add cancellable AMQPS connection tests`, incluindo o
complemento real 4.4.0/4.3.6. Snapshot de 57 caminhos/ASAR conferido sem divergências.
Registrar somente essa entrega e a sincronização documental do aceite; manter
limitações apresentadas. O pedido seguinte autoriza preparar/apresentar contrato
4A.2C, que ainda não foi detalhado/aceito. Não implementar sessão, fazer push ou
interpretar hipóteses futuras como aprovadas. Consultar estado/PROJECTS na retomada.

## Preparação vigente — 4A.2C

4A.2B registrada/conferida em ea116de (pai 9401448, 57 caminhos; Git limpo após
commit). O pedido de seguir autorizou preparar a próxima etapa. Contrato Proposed
no roadmap, com 13 campos/12 critérios e C-01–07: sessão única, AMQPS persistente
sem canais, whoami periódico datado, recuperação limitada por endpoint, lifecycle
e quatro métodos específicos (22 no total) propostos. Nenhum código implementado.

Consultar o contrato antes de agir: cotas por ativação, jitter/background/suspend,
contexto de vhost do perfil e gate de eventos precoces exigem aceite específico.
A 4B conserva consultas/listagem de vhosts/versão/capacidades. Preservar código,
guia/Ajuda e dependências nesta preparação. Não instalar, conectar, implementar
sessão ou fazer commit/push da proposta sem a autorização própria aplicável.

## Autorização vigente — 4A.2C

Em 2026-10-30, “Autorizado” aprovou o contrato 4A.2C/C-01–07 apresentado, incluindo
22 métodos propostos, sublimites e verificações locais/isoladas. A restrição da
preparação anterior foi ampliada por esse aceite. Sem nova dependência, 4B,
provider real, commit/push antecipados. Primeiro provar adapter persistente e
eventos precoces com APIs públicas; se exigir mudança de cliente/versão, API
privada ou arquitetura não prevista, interromper trabalho dependente e apresentar
alternativa para aprovação. PROJECTS registra cada bloco e resultados reais.

## Gate 4A.2C reprovado — decisão adicional pendente

Gate reproduziu seis encerramentos anormais em onze cenários com APIs públicas
Callback/Promise e Node do Electron, antes de entregar o modelo. Check de 216
testes passou separadamente; não significa gate/sessão aprovados. Ver
[evidências](docs/07-testing/sessions-4a2c.md) e
[ADR-0008 Proposed](docs/03-architecture/adr/0008-amqp-lifecycle-safety.md).

Sete ADRs anteriores continuam Accepted; ADR-0008 é novo e não aceito. Recomenda
exceção explícita de patch local mínimo/hashes/instalação/build verificáveis.
Só diff proposto, sem modificar amqplib instalado, produto, guia ou lock.
Não contornar com captura global, internals ou mudança de cliente/processo
não aprovada. Aguardar decisão antes do trabalho dependente; sem conclusão/commit
da 4A.2C ou execução da 4B.

## ADR-0008/A aceita — exceção vigente

Em 2026-10-30, “Autorizo aplicar e testar a alternativa A da ADR-0008” aceitou o
patch pontual e seu fluxo de aplicação/verificação/instalação limpa. Oito ADRs
agora Accepted como decisões; não equivale a implementação homologada.
Aplicar somente o hunk/hash aprovado. Sem novo pacote, modificação de TLS/protocolo,
handler global ou patch em runtime; conteúdo inesperado deve falhar fechado.
Check/start/package/build main verificam a instalação modificada; postinstall aplica.
Executar gates/regressões; só depois de passar retomar a 4A.2C já autorizada.
Sem ampliar a correção, concluir/commitar/push ou executar 4B automaticamente.

## Retomada autorizada — ADR-0008 A / 4A.2C

O proprietário autorizou aplicar/testar A em 2026-10-30. Gate inicial reprovado
foi sucedido por 30 cenários aprovados, instalação limpa e regressões do adapter.
Conforme item 6 da ADR aceita e contrato 4A.2C já autorizado, serviço/IPC/UI/guia
foram retomados. Conclusão/commit ainda exigem aceite; sem push/4B.

amqplib 2.2.0 recebe somente o hunk em tools/patches/amqplib-2.2.0.patch.
postinstall aplica e check/start/package/build verificam versão/hash exatos;
conteúdo inesperado falha fechado. Não remover, ampliar ou ignorar verificação.
[Evidências](docs/07-testing/sessions-4a2c.md) preservam falha original e testes atuais.

Ponte fonte ampliada para 22 métodos específicos: getSessionState/connectSession/
disconnectSession/onSessionState. Sessão única no main, generation/sequence, estados
HTTPS/AMQPS independentes, cinco retries por endpoint/ativação, background/suspend
conforme contrato; nenhum canal/mensagem/topologia. Após package, smokes existentes
e tools/testing/sessions.cjs e rabbitmq-real.cjs sequenciais em recursos próprios.
Resultados finais ainda em coleta; ler PROJECTS/estado antes de agir.

## Resultado vigente — 4A.2C pronta para revisão

237 testes/31 arquivos + seis Node, instalação limpa, gate de 30, package/cinco
smokes e 54 checks reais (27 por RabbitMQ 4.4.0/4.3.6) passaram no pacote final.
Guia/Ajuda 14 tópicos/12 campos, ASAR/capturas/links/Git revisados. [Evidências](docs/07-testing/sessions-4a2c.md).
Conclusão/commit ainda não aprovados. Não repetir implementação, fazer commit/push
ou iniciar 4B por inferência. Próxima ação: apresentar resultado/solicitar aceite.
Limitações de outros SOs/CPUs/cluster/nativos/assistivas/providers/releases mantidas.

## Conclusão 4A.2C aprovada

Em 2026-10-30, “Aprovado” aceitou a conclusão apresentada e autorizou o commit
feat(connections): maintain broker session and bounded recovery. Os 61 arquivos
revisados e o ASAR foram conferidos antes de sincronizar a documentação do aceite.
Resultados e limitações apresentados permanecem válidos. Registrar somente essa
entrega e o aceite; não repetir implementação, fazer push ou avançar à 4B sem
contrato/autorização próprios. Este registro acompanha o commit de entrega.

## Preparação vigente — 4B.1

Após aba792d, “Continuar para a próxima etapa” iniciou preparação/apresentação do
[contrato 4B.1](docs/05-roadmap/roadmap.md): contexto administrativo de leitura,
versão informada, vhosts visíveis paginados e consulta do vhost atual. Status
**Proposed**, com B1-D01–08 e B1-01–10. Quatro novos métodos (22 → 26), limites
específicos e gate real nas duas versões precisam de aceite antes da implementação.

Nesta preparação, alterar somente documentos de planejamento/estado e PROJECTS;
não implementar código, instalar dependências, alterar guia como se já disponível,
executar brokers/build/smokes, commitar ou fazer push. Seleção/troca de vhost fica
para contrato 4B.2 próprio. Resultados da 4A.2C não homologam essas novas consultas.

## Autorização vigente — 4B.1

Em 2026-10-30, “Autorizado” aceitou o contrato 4B.1/B1-D01–08/B1-01–10,
com gate inicial real nas versões fixadas e implementação/verificações locais e
isoladas previstas. A seção anterior é o registro histórico da preparação, agora
aceita. Executar apenas o contrato: consultas administrativas de leitura, sem
seleção de vhost, escrita no broker pelo produto, nova dependência ou alteração
ADR-0008. Atualizar PROJECTS a cada bloco e guia conforme implementação real.
Gate divergente deve interromper trabalho dependente. Conclusão/commit, push e
4B.2 não estão autorizados por esta resposta.

## Resultado vigente — gate 4B.1 / decisão pendente

Gate real reprovou nas duas versões oficiais: quatro cenários passaram e onze
falharam por versão, com cleanup completo. Paginação de vhosts gera HTTP 500;
consulta individual exige administrator e não preserva `.`/`..` nas rotas testadas.
Produto/IPC/UI/guia ainda não implementados; check existente passou 237 testes +
seis Node. [Evidências](docs/07-testing/management-4b1.md) preservam execuções/limites.

[ADR-0009](docs/03-architecture/adr/0009-management-vhost-read-contract.md) está
**Proposed**, com A recomendada: lista completa limitada a 200/256 KiB, sem
paginação/GET individual, presença do vhost atual derivada da lista e três métodos
(25 total). Oito ADRs continuam Accepted; 0009 não aceita. Não aplicar A, elevar
privilégios, mudar broker/versão/dependência ou implementar dependentes sem aceite.
Conclusão/commit/push e 4B.2 continuam fora do escopo autorizado.

## Autorização vigente — ADR-0009 A / 4B.1

“Autorizado”, em 2026-10-30, aceitou A e retomada 4B.1 condicionada ao gate
revisado aprovado, conforme solicitação apresentada/item 8 da ADR. Nove ADRs
Accepted; registro anterior Proposed é histórico. Dois GETs apenas, lista completa
200/256 KiB sem paginação/GET individual e presença do vhost atual, 25 métodos
específicos. Sem dependência nova, mudança ADR-0008, escrita de produto, troca de
vhost, conclusão/commit/push ou 4B.2. Executar gate antes de integrar UI; atualizar
PROJECTS em cada bloco e guia conforme implementação efetiva.

## Resultado vigente — 4B.1 pronta para revisão

ADR-0009 A aceita, gate de 24 e retomada 4B.1 verificados. Check 266 testes/36
arquivos + seis Node, package/seis smokes sequenciais e 60 checks reais (30 por
4.4.0/4.3.6) passaram no pacote final macOS arm64. [Evidências](docs/07-testing/management-4b1.md).
Guia/Ajuda 15 tópicos/12 campos sincronizados; patch/licença/isolamento preservados.

Ponte 25 métodos: getBrokerInfo/listSessionVhosts/cancelManagementRead em
bunnies:management, com respostas/contexto validados. Service/adapter em
src/main/management; UI ManagementInfo em Conexões. Dois GETs fixos, lista completa
200/256 KiB, presença exata do vhost atual; sem GET individual/paginação/seleção.
Cancelamento/deadline/revisão/geração/owner e foreground no main; nenhum cache em disco.
Após package: base, perfis, HTTPS, AMQPS, sessão e tools/testing/management.cjs em
sequência, mais matriz rabbitmq-real.cjs; não sobrepor harnesses GUI. Gate
--management-gate original continua reprovado historicamente; --management-gate-a
prova recorte aceito em recursos próprios, sem instalar dependências.

Apresentar resultados e solicitar conclusão/commit próprio; não registrar commit
ou avançar 4B.2 sem aceite. Limitações dos demais alvos/cluster/assistivas/nativos/
providers/releases mantidas. Atualizar PROJECTS em cada Task e guia em cada mudança.

## Conclusão 4B.1 aprovada

Em 2026-10-31, “Autorizado” aceitou a conclusão apresentada e autorizou o commit
feat(management): add bounded broker information and vhost reads. Os 46 arquivos e
ASAR apresentados foram conferidos por hash antes da sincronização documental do
aceite. Resultados/limitações permanecem os apresentados; nenhum código ou guia
alterado nesta Task, sem repetir execução funcional. Registrar somente essa entrega
e seu aceite. Sem push ou preparação/execução da 4B.2 por inferência; este registro
acompanha o commit de entrega.

## Preparação vigente — 4B.2

Em 2026-11-17, “Continue de onde parou” autorizou preparar/apresentar a etapa
seguinte, não implementá-la. [Contrato 4B.2](docs/05-roadmap/roadmap.md) está
**Proposed**, com B2-D01–08/B2-01–10: catálogo efêmero da lista 4B.1 no main,
seleção explícita, 26 métodos propostos e transição AMQPS fail-closed apenas em
memória. Não editar perfil nem tratar vhost visível como permissão AMQP.

Gate real nas versões fixadas deve passar antes de UI/guia de funcionalidade.
Sem nova consulta HTTPS, canal/recurso/fila, dependência, patch/ADR, persistência
da seleção, código, broker, package/smoke, commit ou push nesta preparação.
Etapa 5 exige contrato próprio. Consultar PROJECTS/estado antes de agir.

## Autorização — 4B.2

“Autoriz” respondeu à pergunta explícita de execução do contrato 4B.2 em
2026-11-17. B2-D01–08 e B2-01–10 orientam a execução e as verificações locais.
Executar primeiro o gate real no harness isolado. Uma divergência que exija
mudar a semântica, cliente, patch ou dependências requer decisão antes dos
dependentes. Conclusão, commit, push e Etapa 5 seguem sujeitos a aceites próprios.

## Resultado inicial — Gate 4B.2 reprovado

RabbitMQ 4.4.0 e 4.3.6 registraram duas conexões quando o fechamento anterior
ficou sem confirmação e a substituta abriu. Quatro grupos passaram e um falhou
por versão, com limpeza completa dos recursos próprios. A integração parou
até o aceite de uma semântica revisada. Ver
[evidências 4B.2](docs/07-testing/vhost-transition-4b2.md) e PROJECTS.

## Revisão aprovada — 4B.2

“Sim” aceitou exigir o fechamento confirmado. O gate revisto passou 12 checks
reais, seis por versão. A implementação usa um catálogo efêmero no main e
`selectSessionVhost` na ponte de 26 métodos. Estado remoto incerto bloqueia
abertura automática pela transição. Aceite de conclusão e commit permanecem
pendentes. Ver PROJECTS e evidências para resultados do pacote.

## Resultado vigente — 4B.2 pronta para revisão

Check 274 + seis Node, package/sete smokes, gate revisado 12 e matriz do pacote
64 checks reais passaram. Guia/Ajuda e evidências sincronizados. A matriz foi
repetida após oscilações de foco nativo, com foco e limpeza verificados no
mesmo ASAR. Conclusão e commit aguardam aceite próprio.

## Conclusão 4B.2 aprovada

Em 2026-11-18, “Aprovado” aceitou a conclusão e autorizou o commit
`feat(connections): switch vhosts after confirmed close`. Os 46 arquivos e
o ASAR apresentado foram conferidos antes do registro. O aceite abrange a
entrega local aprovada. A Etapa 5 exige solicitação e contrato próprios.

## Preparação vigente — 5A

“Continue” iniciou a preparação após o merge `2f1f6cc`, com `main` e árvore
inicialmente limpa. O [contrato 5A](docs/05-roadmap/roadmap.md#contrato-proposto--5a-listagem-e-detalhe-de-filas)
está **Proposed**. 5A-D01–07 e 5A-01–10 propõem dois GETs de filas no vhost
da sessão, uma página de 100, busca literal, detalhe e dois métodos na ponte
(26 → 28). A autorização de execução deve abranger o gate pré-UI na matriz
fixada. Criação (5B), exclusão e purge (5C) exigirão contratos próprios.
A preparação é documental; aguardar o aceite da 5A antes de código,
broker, package ou smokes.

## Execução aprovada — 5A

“Aprovo” aceitou executar 5A-D01–07 e 5A-01–10. Começar pelo adapter e
validar as duas versões fixadas em recursos próprios. Integrar IPC/UI e
guia após o gate. Divergência que exija revisão do contrato interrompe
trabalho dependente. Conclusão, commit e 5B/5C terão aceites próprios.

## Gate 5A reprovado — decisão pendente

Em 4.4.0 e 4.3.6, 12 verificações passaram e uma falhou por versão.
O vhost `detailed` colide com a rota global de filas. A revisão
proposta impede essa listagem antes do I/O. Aguardar aceite da
revisão e passar gate revisado antes de integrar IPC/UI/guia.
[Evidências](docs/07-testing/queues-5a.md).

## Revisão aprovada — 5A

“Aprovo”, em 2026-11-19, aceitou recusar no main, antes do I/O, a
listagem para o vhost de nome exato `detailed` e explicar o motivo
em Filas. Repetir o gate nas duas versões antes de integrar IPC/UI/guia.
Conclusão e commit exigem aceite próprio.

## Validação parcial — 5A

Gate revisado passou 28 verificações reais. Filas em leitura, ponte com
28 métodos e Guia/Ajuda sincronizados. Package, check (283 + seis Node)
e smokes de perfis/HTTPS/AMQPS passaram em macOS arm64. A sessão gráfica
bloqueada impede concluir base, Sessão, Management, transição, Filas,
capturas e matriz no pacote. Consultar PROJECTS e evidências na retomada.

## 5A pronta para revisão

Check passou 283 testes e seis Node, gate revisado 28, package e oito
smokes. Matriz no mesmo ASAR passou 70 verificações reais em RabbitMQ
4.4.0 e 4.3.6, com limpeza completa. Capturas dos dois temas a 200%
revisadas e Guia/Ajuda sincronizados. Conclusão e commit exigem aceite
próprio. Ver [evidências](docs/07-testing/queues-5a.md).

## Conclusão da 5A aprovada

Em 2026-11-19, “Aprovo a conclusao da 5A” aceitou a conclusão da listagem
e do detalhe de filas no recorte apresentado. Conferidos os 42 arquivos
e o ASAR da revisão. O commit `feat(queues): add scoped queue reads`
aguarda autorização. 5B/5C exigem contratos próprios. Ver
[evidências](docs/07-testing/queues-5a.md).

## Commit da 5A autorizado

Em 2026-11-19, “Autorizado, pode prosseguir” aceitou o registro local
`feat(queues): add scoped queue reads`. A entrega, os documentos de
aceite e o ASAR foram conferidos antes do registro. O próximo contrato
depende de solicitação própria.

## Preparação vigente — 5B

Após `cd1c2bf`, “Continue” pediu preparar o contrato da 5B. A proposta
está Proposed e cobre declaração classic/quorum via Management HTTPS,
conferência da fila após aceite e tratamento de resultado incerto.
Aprovar 5B-D01–07 e 5B-01–09 antes do adapter e do gate isolado.
A preparação é documental. A 5C tem contrato próprio.

## Execução autorizada — 5B

“Autorizo” aceitou 5B-D01–07 e 5B-01–09 em 2026-11-20. Começar pelo
adapter e gate real em brokers isolados. A integração depende do
resultado. Conclusão, commit e 5C requerem aceites próprios.

## Validação parcial — 5B

Gate final passou 18 verificações nas versões 4.4.0/4.3.6. Ponte com
30 métodos e Guia/Ajuda sincronizados. Check (291 + seis Node), package
e smokes de Perfis, HTTPS e AMQPS passaram em macOS arm64. A sessão
gráfica bloqueada impede concluir as verificações de foco e a matriz
empacotada. Ver [evidências](docs/07-testing/queues-5b.md) na retomada.

## 5B pronta para revisão

Check 291 + seis Node, gate final 20, package, nove smokes e 76
verificações reais no mesmo ASAR passaram. Revisadas as capturas a
200%. O cenário 5xx em conflito com nome Unicode tem resultado
incerto e consulta manual. Conclusão e commit aguardam aceite
próprio. Ver [evidências](docs/07-testing/queues-5b.md).

## Conclusão e commit da 5B aprovados

Em 2026-11-20, “Aprovado” aceitou a conclusão e autorizou o commit local
`feat(queues): add verified queue declarations`. Os 36 arquivos
apresentados, o ASAR e a matriz foram conferidos antes do registro.
O aceite mantém as limitações documentadas. A 5C exige solicitação e
contrato próprios. Ver [evidências](docs/07-testing/queues-5b.md).

## Preparação vigente — 5C.1

“Continue” após `dd52421` iniciou a preparação. O
[contrato 5C.1](docs/05-roadmap/roadmap.md#contrato-proposto--5c1-purge-com-confirmação-nativa)
propõe purge de fila classic/quorum com diálogo nativo no main e gate
em brokers isolados, incluindo efeitos sobre estados adicionais em quorum.
Status Proposed. A exclusão condicional segue pendente de um contrato
com garantia verificável no broker. O aceite da 5B permanece registrado.
Aguardar aprovação da 5C.1 antes de código, brokers, package ou
smokes. Conclusão e commit exigem seus próprios aceites.

## Execução aprovada — 5C.1

Em 2026-11-20, “Aprovo” aceitou 5C.1-D01–07 e 5C.1-01–08.
Começar pelo adapter e gate real no harness isolado. Integrar IPC/UI
e Guia/Ajuda após passar o gate. Uma mudança de semântica ou escopo
exige decisão antes do trabalho dependente. Exclusão condicional,
conclusão, commit e push têm aceites próprios.

Gate passou 20 verificações, dez em cada versão, após ajustar a
negociação e o tratamento de 404. A integração autorizada prossegue
com base nas [evidências](docs/07-testing/queues-5c1.md).

Check 299 + seis Node, package macOS arm64 e smokes de Perfis, HTTPS
e AMQPS passaram. Foco nativo, capturas e matriz no mesmo ASAR aguardam
sessão gráfica desbloqueada. Guia/Ajuda acompanham o fluxo de purge.

Na retomada, “Validado e aprovado, pode continuar” aceitou o fluxo
apresentado. Nove smokes de regressão passaram no mesmo pacote.
O diálogo de purge foi aberto e cancelado nativamente com zero
DELETEs. Capturas a 200% e matriz do pacote aguardam foco nativo.

## Conclusão da 5C.1 aprovada

Em 2026-11-20, “Aprovado” reiterou o aceite da 5C.1. O smoke de
purge passou seis grupos, as capturas a 200% foram revisadas e a
matriz do executável passou 36 verificações por versão. Check com 299
testes e seis Node, além de dez smokes no mesmo ASAR. Registra-se o commit local
`feat(queues): add confirmed message purge`. Exclusão condicional
e validação nativa em Windows/Linux permanecem pendentes. Próximos
contratos exigem solicitação própria.
[Evidências](docs/07-testing/queues-5c1.md)

## Preparação vigente — 6A

“Continue” iniciou a preparação documental após `013c899`. O
[contrato 6A](docs/05-roadmap/roadmap.md#contrato-proposto--6a-leitura-de-exchanges-e-bindings)
está **Proposed**, com 6A-D01–07 e 6A-01–08. Propõe listagem paginada,
detalhe e bindings por direção no vhost ativo via HTTPS, com gate real do
adapter em 4.4.0/4.3.6 antes da integração e três novos métodos específicos.
A implementação, verificações funcionais e mudanças do guia dependem do
aceite. Escritas de topologia e FR-010 seguem pendentes em escopos próprios.

## Execução aprovada — 6A

“Aprovo” aceitou 6A-D01–07 e 6A-01–08 em 2026-11-20. Validar primeiro
o adapter nas duas versões fixadas. Prosseguir com IPC, interface, guia
e verificações do pacote após aprovação do gate. Conclusão, commit e
escritas de topologia exigem aceites próprios.

## Resultado vigente — 6A pronta para revisão

Gate final 22, check 308 + seis Node, package, 11 smokes e 70 verificações
no executável macOS arm64 passaram. A ponte tem 35 métodos específicos.
Guia/Ajuda com 19 tópicos e capturas a 200% conferidas. Windows, Linux,
escritas de topologia e FR-010 continuam pendentes. A conclusão e o commit
`feat(exchanges): add scoped exchange and binding reads` aguardam aprovação.
[Evidências](docs/07-testing/exchanges-6a.md).

## Conclusão 6A aprovada

Em 2026-11-20, “Aprovo” aceitou a conclusão da 6A e o commit local
`feat(exchanges): add scoped exchange and binding reads`. A validação nativa em
Windows e Linux segue pendente. As escritas do M04 exigem contrato próprio.

## Preparação vigente — 6B

“Continue” iniciou a preparação do [contrato 6B](docs/05-roadmap/roadmap.md#contrato-6b--declaração-de-exchanges)
após o commit `80ad6f2`. A proposta abrange declaração e conferência de
exchanges no vhost ativo. A execução de 6B-D01–06 e 6B-01–07 depende
do aceite. Exclusão e escrita de bindings terão contratos próprios.

## Execução aprovada — 6B

“Aprovo” autorizou o contrato em 2026-11-20. Começar pelo gate do adapter.
Uma divergência que exija alterar o catálogo ou a semântica requer decisão.

## Resultado vigente — 6B pronta para revisão

Gate com 52 verificações, check 314 + seis Node, package, 12 smokes e matriz
com 80 verificações passaram em macOS arm64. A ponte tem 37 métodos e o
Guia/Ajuda tem 20 tópicos. Conclusão e commit local aguardam aceite.
[Evidências](docs/07-testing/exchange-declaration-6b.md).

## Conclusão 6B aprovada

Em 2026-11-20, “Aprovo” aceitou a conclusão da 6B e o commit local
`feat(exchanges): add verified exchange declarations`. A validação nativa dos demais alvos continua pendente.

## Preparação vigente — 6C

“Continue” iniciou a preparação após `2138fd6`. O
[contrato 6C](docs/05-roadmap/roadmap.md#contrato-6c--validação-da-exclusão-de-exchanges) está Proposed.
A próxima autorização solicitada abrange a matriz isolada da exclusão
condicional de exchanges e o relatório. Uma decisão posterior define a
política e a integração de produto.

## Resultado vigente — gate 6C concluído

“Aprovo” autorizou a matriz isolada e o relatório em 2026-11-20. Passaram
18 verificações por versão. A exclusão condicional protege a origem dos
bindings. Foram observados perda de bindings de entrada, auto-delete em
cadeia e exclusão de uma exchange recriada pelo mesmo nome. A decisão de
produto e o commit têm autorizações próprias.
[Evidências](docs/07-testing/exchange-delete-6c.md).

## Conclusão 6C aprovada

Em 2026-11-20, “Aprovo” aceitou manter a exclusão indisponível e registrar
o gate e o relatório no commit local `test(exchanges): verify conditional deletion behavior`. Uma futura operação de
exclusão depende de proteção para bindings de entrada e para a instância
confirmada. Escritas de bindings terão contrato próprio.

## Preparação vigente — 6D

“Continue” iniciou a preparação após `d42b7da`. O
[contrato 6D](docs/05-roadmap/roadmap.md#contrato-6d--criação-de-bindings) propõe criar bindings
exchange→fila e exchange→exchange, com conferência por identidade do broker.
A execução depende do aceite de 6D-D01–06 e 6D-01–07.

## Resultado vigente — gate inicial 6D reprovado

“Aprovo” autorizou 6D-D01–06 e 6D-01–07. Em 4.4.0 e 4.3.6, o
GET individual de identidade `.` retornou a coleção do par, e o de `..`
retornou HTTP 400. O restante da rodada passou 15 grupos por versão.
A revisão proposta usa GET limitado do par apenas nesses dois casos.
Aguardar decisão antes do gate revisado e da integração dependente.
[Evidências](docs/07-testing/binding-create-6d.md).


## Revisão aceita — 6D

“Aprovo e continue a proxima etapa” aprovou a conferência limitada do par
para as identidades `.` e `..`. O gate revisado passou 18 verificações
por versão. A ponte da implementação tem 39 métodos específicos. A
conclusão e o commit próprios dependem dos resultados e do aceite.

## Resultado vigente — 6D pronta para revisão

Gate revisado com 36 verificações, check 320 mais seis Node, package,
13 smokes e matriz real de 76 verificações passaram no macOS arm64. O
Guia/Ajuda tem 21 tópicos. Conclusão e commit aguardam aceite.
[Evidências](docs/07-testing/binding-create-6d.md).

## Conclusão 6D aprovada

Em 2026-11-21, “Aprovo e pode seguir para proxima etapa” aceitou a
conclusão da 6D e o commit local `feat(bindings): add verified binding creation`. O pedido seguinte autoriza
preparar o próximo contrato. A validação por plataforma segue nas evidências.

## Preparação vigente — 6E

“Pode seguir para proxima etapa” iniciou a preparação do
[contrato 6E](docs/05-roadmap/roadmap.md#contrato-6e--validação-da-remoção-de-bindings) após `8ca3aa6`.
O contrato propõe validar a remoção de bindings, identidade e efeitos
de auto-delete usando brokers isolados. Execução e relatório aguardam aceite.

## Resultado vigente — gate 6E concluído

“Aprovo” autorizou o gate e relatório em 2026-11-21. Passaram 18 verificações
por versão. A remoção exata preservou outros vínculos nos casos comuns.
A corrida de último vínculo removeu duas exchanges em cascata, e a
recriação equivalente manteve a identidade e foi atingida pelo DELETE.
A decisão de produto e o commit aguardam aceite.
[Evidências](docs/07-testing/binding-delete-6e.md).

## Conclusão 6E aprovada

Em 2026-11-21, “Aprovo” aceitou manter a remoção de bindings indisponível
até ser possível preservar as exchanges e garantir o vínculo confirmado.
O aceite abrange o commit local `test(bindings): verify binding removal behavior`.

## Preparação vigente — 7A

“Continue de onde parou” iniciou a preparação após `967b47e`.
O [contrato 7A](docs/05-roadmap/roadmap.md#contrato-7a--publicação-amqps-com-confirmações)
está **Proposed**. A proposta cobre uma publicação AMQPS explícita por
ação, com confirmação do broker, falta de rota, rejeição e resultado
incerto. O gate em RabbitMQ 4.4.0 e 4.3.6 isolados, a integração e as
verificações de 7A-D01–06 e 7A-01–07 aguardam aprovação do contrato.

## Execução aprovada — 7A

“Aprovo” autorizou executar 7A-D01–06 e 7A-01–07 em 2027-01-28.
Começar pelo gate do adapter em 4.4.0 e 4.3.6 isolados. A integração
depende do resultado. Mudanças de semântica, cliente ou limites, bem
como a conclusão e o commit, exigem decisão própria.

Gate completo passou 28 grupos nas duas versões. A integração autorizada
prossegue com autoridade e contexto no main e dois métodos específicos.

## Verificação do publicador — 7A

A ponte tem 41 métodos específicos. O main mantém a autoridade sobre a
sessão e a vaga de publicação. A tela, o Guia e a Ajuda acompanham
FR-015–018. Ver [evidências](docs/07-testing/publishing-7a.md) e os
resultados no PROJECTS. O aceite de conclusão e o commit são posteriores
à verificação do executável.

## Resultado vigente — 7A pronta para revisão

Gate 28, check 327 mais seis Node, package macOS arm64, 14 smokes e
18 verificações na matriz do executável passaram. Guia/Ajuda têm
22 tópicos. O aceite da conclusão e do commit local
`feat(messages): add confirmed AMQPS publishing` está pendente.

## Conclusão 7A aprovada

Em 2027-01-28, “Aprovo” aceitou a conclusão da 7A e autorizou o commit
local `feat(messages): add confirmed AMQPS publishing`. Os 41 arquivos
e o ASAR conferiram com a revisão apresentada. O aceite mantém as
limitações de plataforma e de topologia registradas nas
[evidências](docs/07-testing/publishing-7a.md). A Etapa 8 segue
sujeita a solicitação e contrato próprios.

## Conclusão aprovada — 8A

“Continue” iniciou a preparação após `2171a80`; “Aprovo” aceitou a execução. O
[contrato 8A](docs/05-roadmap/roadmap.md#contrato-8a--visão-geral-do-vhost-e-atualização-limitada)
está Accepted para execução. Gate pré-UI passou sete verificações por versão
em RabbitMQ 4.4.0 e 4.3.6 isolados. Integração, Guia/Ajuda, check, package,
14 smokes e matriz final de 66 verificações no executável passaram em macOS arm64.
Em 2026-11-28, “Aprovo” aceitou a conclusão e autorizou o commit local
`feat(dashboard): add vhost overview`. Sem push ou próxima etapa autorizados.
