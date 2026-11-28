# Evidências da publicação 7A

Escopo autorizado por “Aprovo”. A base da retomada foi `967b47e` em
`main`. O [contrato](../05-roadmap/roadmap.md#contrato-7a--publicação-amqps-com-confirmações)
define os limites e a ordem de integração.

## Gate do adapter

`node tools/testing/rabbitmq-real.cjs --publishing-gate` compilou o
adapter AMQPS do produto e executou as duas imagens oficiais isoladas,
4.4.0 e 4.3.6, de nó único em arm64. Docker 29.8.0. A execução final
do gate passou **28 verificações**, 14 em cada broker, e confirmou a
limpeza. O patch instalado de amqplib 2.2.0 passou a verificação de
integridade da ADR-0008.

| Cenário | Evidência |
| --- | --- |
| Exchange nomeada e padrão | O observador recebeu os bytes, os tipos de header e as propriedades de exemplo. Os nomes e vhosts foram preservados, inclusive Unicode, chave vazia, `detailed` e percentual literal |
| Confirmações e retornos | Ack, retorno mandatory de mensagem sem rota no limite de 1 MiB, recusa por exchange ausente e permissão negada |
| Nack parcial | Uma fila com `reject-publish` recusou a publicação. Outra fila recebeu os bytes da mesma publicação |
| Limites | Frame de propriedades de 4 KiB aceito, excesso recusado. Guardas verificaram JSON, profundidade, UTF-8, headers, limite do payload e envelope IPC |
| Falhas e prazos | Relay de teste suspendeu a resposta sem decifrar TLS. O observador confirmou recebimento antes do corte, do cancelamento e do timeout. O adapter devolveu resultado incerto e o observador encontrou uma única mensagem |
| Canal e autoridade | Antes do envio, cancelamento e contexto inválido resultaram em zero mensagens. Abertura tardia foi encerrada sem envio. Após 1 s de fechamento sem confirmação, a vaga permaneceu bloqueada até a liberação |
| Fluxo e TLS | Alarme real gerou bloqueio e liberação. A conexão bloqueada recusou uma nova publicação. CA inválida foi rejeitada pelo cliente |
| Limpeza | O observador verificou zero canais, conexões, consumidores e mensagens de teste restantes antes da remoção dos recursos próprios |

Na primeira rodada, passaram 13 grupos por versão. Na rodada seguinte,
o alarme foi acionado depois do fechamento do canal e a conexão
permaneceu com fluxo desconhecido. A fixture final acionou o alarme
antes da publicação que provoca a notificação e testou a recusa
de um segundo envio. As duas rodadas intermediárias removeram os
recursos. A documentação do broker descreve a notificação durante
atividade de publicação. [Notificações de bloqueio](https://www.rabbitmq.com/docs/connection-blocked)

Os testes determinísticos do adapter verificaram pressão de buffer e
`drain`, retorno já observado antes do cancelamento, falha genérica de
canal e fechamento tardio após cancelamento. Esses testes complementam
a prova com RabbitMQ.

## Integração desktop

O `check` após integração passou 327 testes Vitest e seis verificações
Node do patch. O package macOS arm64 passou. O ASAR verificado
tem SHA-256 `1fbc115b541096085a41e6f55bdf6e40e58928b821bd0b9c26c47d8df2081e46`,
1.137.245 bytes e 15 entradas. A inspeção confirmou os dois métodos
de publicação, apenas `require("electron")` no preload e a licença MIT
de amqplib. O artefato exclui fixtures, chaves e testes.

Os 13 smokes de regressão passaram no mesmo ASAR, com repetição de
troca de vhost, declaração de exchange e criação de binding após
falhas transitórias de disponibilidade e foco. HTTPS e AMQPS agora
verificam o envio desabilitado na tela Publicar sem sessão.

Os ensaios iniciais do smoke e da matriz identificaram esperas do
harness no preenchimento inicial e no foco. Uma regressão identificou
campos do publicador montados fora da sua página. O formulário agora
só é renderizado na página Publicar. A repetição no ASAR final
confirmou visual e foco a 200% em ambos os temas, confirmação e bytes
observados na fila. Os harnesses novos também foram ajustados para
navegar pela confirmação de descarte e selecionar o perfil antes de
desconectar. Os ensaios registraram limpeza. Guia e Ajuda têm 22
tópicos e usam a fonte canônica compartilhada.

### Resultado no executável

- `node tools/testing/rabbitmq-real.cjs --publishing-smoke` passou oito
  grupos com RabbitMQ 4.4.0. O cenário de produção validou revisão,
  foco, teclado, os dois temas a 200%, validação JSON, envio confirmado,
  descarte e desconexão.
- `node tools/testing/rabbitmq-real.cjs --publishing-matrix` passou 18
  grupos, nove em cada versão. A matriz usou uma conta sem tag
  administrativa para verificar publicação quando o HTTPS estava
  indisponível. Confirmou retorno, recusa de escrita, exchange ausente,
  geração incorreta, nack parcial e cancelamento incerto com aviso
  antes de repetir. O observador conferiu o destino e os efeitos.
- Os 14 smokes (13 de regressão e um do publicador) e a matriz
  passaram no mesmo ASAR. Os brokers e redes de teste foram removidos.
  A validação confirmou zero conexões, canais e consumidores após
  o encerramento e zero tráfego externo do renderer.

O recorte validado usa macOS arm64 e brokers de nó único. Windows,
Linux, macOS x64, cluster/HA, tecnologias assistivas e homologação
de release continuam pendentes.

## Conclusão aprovada

Em 2027-01-28, “Aprovo” aceitou a conclusão e o commit local
`feat(messages): add confirmed AMQPS publishing`. Os 41 arquivos
apresentados, o ASAR e os registros de teste foram conferidos antes
da atualização documental. Os resultados funcionais referem-se às
execuções registradas acima.
