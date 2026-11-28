# M05 — Publicação de mensagens

A etapa 7A cobre FR-015–018 e MVP-M01/M02. A execução foi autorizada
por “Aprovo”. A validação e o aceite de conclusão constam no
[histórico do projeto](../../PROJECTS_STATUS.md).

## Contexto e interface

Publicar usa o vhost da sessão AMQPS vigente. A interface abre pela
navegação ou a partir do detalhe de uma exchange. O destino pode ser a
exchange padrão com nome AMQP vazio ou uma exchange nomeada. Routing key
e payload preservam o texto informado. O editor valida JSON e representa
o corpo como dado. Os campos e as ações estão no
[guia do usuário](../10-user-guide/README.md#publicar-mensagem).

O main possui a autoridade sobre janela, sessão, geração, revisão e
conexão. A revisão do perfil é conferida antes de abrir o canal. O
contexto é reconferido antes de publicar. Mudanças de contexto e
lifecycle interrompem a espera. A falha de HTTPS permite que o
publicador continue enquanto a sessão AMQPS estiver disponível.

A ponte específica usa `publishSessionMessage` e
`cancelMessagePublish` via `bunnies:publish`. A operação e o cancelamento
são vinculados ao contexto e ao identificador do pedido. O resultado
contém estado, diagnóstico sanitizado, instante e correlação.
Rascunho e resultados permanecem em memória.

## Transporte e resultados

Uma ação abre um canal confirm na conexão existente e envia no máximo
uma mensagem com `mandatory`. O canal e seu único delivery tag
correlacionam retorno, ack e nack. A espera respeita o prazo total de
30 s e até 10 s após o envio. Um buffer cheio pode exigir `drain`.
O fechamento do canal tem janela de confirmação de 1 s. Enquanto houver
um canal anterior com encerramento pendente, a conexão recusa novo canal
de publicação até a liberação ou o encerramento da conexão.

| Estado | Evidência |
| --- | --- |
| Confirmado | Ack do broker, sem retorno de falta de rota. Processamento pelo consumidor tem confirmação própria |
| Sem rota | Retorno mandatory correlacionado |
| Rejeitado | Nack ou recusa inequívoca de publicação. Nack pode indicar entrega parcial |
| Incerto | Perda de evidência após possível envio. Nova tentativa exige ação explícita com aviso de duplicação |
| Não enviado | Interrupção ou recusa anterior à chamada de publicação |

O editor aceita texto e JSON UTF-8 de até 1 MiB. JSON tem limite de
16 níveis. O envelope serializado pode ter até 2 MiB. As propriedades
AMQP e até 64 headers primitivos compartilham um frame de até 4 KiB
incluindo o overhead. Os campos shortstr aceitam até 255 bytes UTF-8.
Ver [requisitos não funcionais](../02-requirements/non-functional-requirements.md).

Consumo, inspeção, binário, templates, lote e histórico persistente
seguem fora do recorte da 7A.
