# Guia do usuário — Bunnies

<!-- Gerado de guide.json por npm run docs:generate. Não editar este Markdown diretamente. -->

Use este guia para organizar perfis locais de RabbitMQ e entender os controles disponíveis. O mesmo conteúdo está na aba Ajuda do aplicativo, sem precisar de internet.

## Índice

- [O que está disponível nesta versão](#disponibilidade)
- [Primeiros passos e distribuição](#primeiros-passos)
- [Conectar, acompanhar e encerrar uma sessão](#manter-sessao)
- [Acompanhar a visão geral do vhost](#visao-geral)
- [Consultar versões e vhosts visíveis](#informacoes-administrativas)
- [Criar um perfil local](#criar-perfil)
- [Selecionar um perfil e recarregar a lista](#selecionar-e-recarregar)
- [Editar um perfil e descartar alterações](#editar-e-cancelar)
- [Remover um perfil local](#remover-perfil)
- [Configurar CA e testar HTTPS](#ca-e-teste-https)
- [Testar AMQPS e abertura do vhost](#teste-amqps)
- [Senhas, privacidade e encerramento](#senhas-e-privacidade)
- [Temas, navegação e janela](#temas-e-navegacao)
- [Menus e teclado](#menus-e-teclado)
- [Resolver problemas](#resolver-problemas)
- [Listar, pesquisar e detalhar filas](#consultar-filas)
- [Criar uma fila classic ou quorum](#declarar-fila)
- [Limpar mensagens de uma fila](#limpar-mensagens)
- [Consultar exchanges e bindings](#consultar-exchanges)
- [Declarar uma exchange](#declarar-exchange)
- [Criar um binding](#criar-binding)
- [Publicar mensagem](#publicar-mensagem)
- [Funções adicionais ainda indisponíveis](#funcoes-de-broker)

<a id="disponibilidade"></a>

## O que está disponível nesta versão

Esta é uma versão em desenvolvimento. Você pode organizar perfis locais, configurar CA por perfil, testar autenticação HTTPS/AMQPS, conectar explicitamente uma sessão, acompanhar a visão geral limitada do vhost ativo, consultar versões informadas e vhosts visíveis por HTTPS, listar, detalhar e declarar filas no vhost ativo, limpar mensagens de filas classic e quorum, usar temas e consultar a Ajuda.

Salvar ou selecionar um perfil não conecta ao broker. Testar HTTPS e Testar AMQPS usam conexões transitórias. Conectar mantém uma conexão AMQPS e verifica a autenticação HTTPS periodicamente. Os dois endereços são independentes: o aplicativo não comprova que apontam ao mesmo broker.

Exchanges permite consultar e declarar exchanges no vhost ativo. Publicar envia uma mensagem explícita por AMQPS no vhost ativo. Visão geral oferece métricas limitadas das filas visíveis; consumo e inspeção de mensagens permanecem indisponíveis. Senhas protegidas salvas no dispositivo continuam indisponíveis; use senha somente nesta execução.

<a id="primeiros-passos"></a>

## Primeiros passos e distribuição

O Bunnies é um aplicativo desktop para Windows, Linux e macOS. A validação local atual foi feita em macOS arm64; os demais sistemas e arquiteturas ainda precisam de homologação. Não existe versão web.

Ainda não há instaladores publicados ou um fluxo de atualização automática. Se receber um pacote de desenvolvimento do responsável pelo projeto, confirme a compatibilidade com seu sistema e arquitetura antes de abrir. Este guia não representa uma homologação de instalador ou assinatura.

1. Abra o aplicativo e acesse Conexões na barra lateral.
2. Clique em Novo perfil e preencha os dados do seu ambiente. Os exemplos deste guia são fictícios; confirme os valores com o responsável pelo broker.
3. Salve o perfil e selecione-o na lista para consultar o resumo. Se houver senha disponível nesta execução, clique em Testar HTTPS para verificar o acesso administrativo. O resultado não ativa sessão nem verifica AMQPS.
4. Abra Ajuda na barra lateral sempre que precisar revisar uma função. Em janela estreita, o ícone de ajuda continua disponível; Expandir navegação mostra os nomes dos destinos.

<a id="manter-sessao"></a>

## Conectar, acompanhar e encerrar uma sessão

Em Conexões, selecione um perfil salvo que tenha senha disponível nesta execução e clique em Conectar. A sessão começa no vhost do Endpoint AMQPS. Para usar outro vhost temporariamente, consulte a lista no painel Informações administrativas. Os testes avulsos ficam indisponíveis enquanto há sessão ou encerramento em curso. Na Visão geral, consulte um resumo HTTPS das filas visíveis no vhost da sessão.

O cabeçalho identifica nome, ambiente e vhost. Produção tem texto e símbolo de alerta. Conectado significa AMQPS estabelecido e autenticação HTTPS verificada, sem comprovar saúde do cluster, permissões de recursos ou capacidade de publicação. Fluxo não verificado significa que o broker ainda não enviou indicação de bloqueio/liberação; não é teste de publicação.

HTTPS é uma consulta de autenticação; a hora mostrada é a última verificação bem-sucedida. Em caso de erro, o horário da falha aparece separadamente, preservando a hora do último sucesso quando houver. A próxima consulta começa cinco segundos após a anterior terminar, sem sobreposição. AMQPS é uma conexão mantida com heartbeat. Conexão parcial indica que os endpoints têm resultados diferentes ou o broker bloqueou o fluxo. Confira o erro de cada endpoint.

Falhas transitórias de rede/prazo podem gerar até cinco novas tentativas por endpoint nesta ativação, com intervalos de aproximadamente 1, 2, 4, 8 e 16 segundos e variação de até 20%. Recuperar a conexão não renova esse limite. Erros de certificado, autenticação, vhost, permissão ou protocolo não são repetidos automaticamente. Após corrigir a causa, desconecte e clique em Conectar para iniciar outra ativação.

Ao minimizar, ocultar ou tirar o foco da janela, consultas HTTPS, negociações pendentes e novas tentativas são pausadas. Uma conexão AMQPS já estabelecida mantém tráfego de heartbeat. Ao voltar à janela, uma consulta vencida pode ser refeita, sem executar todas as consultas atrasadas. Suspender o computador encerra a conexão AMQPS; ao retomar, a sessão desejada tenta recuperar dentro do mesmo limite.

Cancelar conexão ou Desconectar encerra o trabalho e impede recuperação automática. Fechar/recarregar a janela, sair do aplicativo, salvar qualquer perfil ou remover um perfil também encerra a sessão. Mudanças externas no arquivo são detectadas na próxima leitura, consulta ou tentativa, não instantaneamente. Abrir novamente a janela não reconecta.

O encerramento aguarda até um segundo pela confirmação AMQP. Se ela não chegar, os recursos locais são liberados e o aplicativo informa que o broker não confirmou; não confunda isso com confirmação remota. No macOS, fechar a janela pode manter o processo e a senha em memória; use Sair para finalizar a execução.

1. Confira perfil, ambiente, CA, endereços e vhost antes de conectar. Se a senha não estiver disponível, edite o perfil e informe Nova senha.
2. Clique em Conectar e acompanhe separadamente os estados HTTPS e AMQPS no cabeçalho. Durante a abertura, Cancelar conexão permite interromper.
3. Para trocar ambiente, encerre com Desconectar, selecione ou edite o perfil desejado e clique em Conectar novamente.
4. Depois de conectar, abra Visão geral para acompanhar as filas e métricas disponíveis no vhost ativo.

- Os formulários continuam disponíveis durante a sessão; salvar uma alteração encerra a sessão de forma conservadora. Selecionar outro perfil na lista apenas muda a seleção, mantendo o contexto ativo identificado no cabeçalho.
- Com HTTPS disponível e AMQPS estabelecido, a sessão permite as consultas de Filas no vhost ativo.

<a id="visao-geral"></a>

## Acompanhar a visão geral do vhost

Visão geral consulta a primeira página, ordenada por nome, com até 100 filas visíveis no vhost da sessão. A fonte é HTTPS Management. O resumo mostra o ambiente, perfil, vhost e o instante em que a leitura terminou. Produção aparece identificada no contexto.

Ao abrir a tela elegível, o aplicativo inicia uma leitura. Enquanto a janela está ativa e HTTPS permanece disponível, a atualização automática agenda a próxima tentativa cinco segundos após cada conclusão. AMQPS pode estar indisponível, desde que o contexto do vhost esteja estável. Uma troca de vhost ou fechamento remoto incerto bloqueia a consulta.

Filas visíveis no vhost corresponde à contagem informada pelo endpoint. As somas de mensagens prontas, entregues sem confirmação e consumidores só aparecem quando todas as filas estão cobertas e o campo existe em todas elas. Com mais de 100 filas, a contagem permanece disponível e as somas ficam indisponíveis por cobertura parcial. Cada indicador informa em quantas filas o campo estava disponível. Consumidores representa inscrições nas filas, não conexões distintas.

A lista de filas com mensagens prontas mostra até cinco filas da primeira página, em ordem decrescente e com desempate pela ordem recebida. O ranking é relativo às filas consultadas com essa métrica disponível. Uma fila com backlog maior fora da primeira página não entra no ranking.

Desmarque Atualização automática para pausar as tentativas. Atualizar agora respeita o intervalo mínimo de cinco segundos. Cancelar consulta interrompe a leitura em andamento. Consultas canceláveis ainda podem gerar requisições e registros no servidor.

Falhas transitórias deixam o último snapshot do mesmo contexto marcado como desatualizado e a atualização volta à cadência normal. Recusa de autenticação ou permissão, vhost ausente, falha TLS, redirecionamento, limite ou resposta incompatível interrompem as tentativas automáticas até uma ação manual ou um novo contexto elegível. Ao perder autorização ou mudar de sessão, geração ou vhost, o snapshot é removido.

1. Conecte um perfil em Conexões e mantenha a janela em primeiro plano com HTTPS verificado.
2. Abra Visão geral e confira ambiente, vhost, fonte e horário da leitura.
3. Confira a cobertura antes de interpretar as somas. A lista de filas prioritárias cobre somente a primeira página consultada.
4. Pause a atualização automática, use Atualizar agora ou cancele a consulta conforme necessário. Use Abrir Filas para pesquisar ou detalhar uma fila e Abrir Conexões para rever a sessão.

- Os nomes . e .. e o vhost detailed são recusados antes da consulta por ambiguidade de rota. A tela não usa fallback para listar filas de todos os vhosts.
- O Bunnies conserva somente o snapshot mais recente em memória. Não cria histórico, gráficos ou alertas.

<a id="informacoes-administrativas"></a>

## Consultar versões e vhosts visíveis

Em Conexões, mantenha selecionado o perfil da sessão ativa. O painel Informações administrativas permite duas consultas manuais: Consultar informações e Listar vhosts. É necessário HTTPS disponível e janela ativa; AMQPS pode estar indisponível. Entrar na tela, abrir Ajuda ou restaurar a janela não inicia essas consultas automaticamente.

Consultar informações mostra as versões RabbitMQ e Management informadas pelo endpoint HTTPS. Campo ausente aparece Desconhecido. Série da matriz de referência não homologa todas as funcionalidades, permissões ou configurações. Outra versão ou prerelease aparece fora da matriz; isso não altera o broker nem habilita operações.

Listar vhosts mostra uma lista completa limitada a 200 nomes e 256 KiB de resposta. Quando algum limite é ultrapassado, o painel recusa a lista inteira. Os metadados extras são descartados. A lista fica disponível para selecionar um vhost durante cinco minutos, enquanto a sessão e a janela permanecem no mesmo contexto.

O nome exato do vhost atual é procurado na lista recebida. Visível no snapshot HTTPS não comprova acesso AMQP, direito de criar filas ou publicar. Não listado não comprova inexistência e não encerra a sessão. Monitoring e administrator podem visualizar vhosts sem acesso AMQP. Os dois endpoints do perfil podem apontar para brokers diferentes.

As consultas são apenas leitura, mas geram requisições/logs no servidor. O servidor pode construir uma lista maior antes da interrupção do cliente; o limite local não garante baixo custo para ambientes grandes. Para esses ambientes, o aplicativo pode recusar a listagem nesta versão.

Somente uma operação administrativa ocorre por vez. O prazo das consultas manuais é de 10 segundos e o de declaração é de 30 segundos. A limpeza de mensagens ocupa a vaga enquanto consulta o alvo, aguarda a confirmação e recebe o resultado. A verificação whoami da sessão continua independente.

O horário do último sucesso permanece visível. Se uma nova consulta falhar, seu horário de falha aparece separado, e o resultado anterior fica marcado Desatualizado. Não trate um resultado antigo como disponibilidade atual.

Sair de Conexões, selecionar outro perfil, salvar/remover perfil, desconectar, recarregar/fechar a janela, sair, perder foco/minimizar ou suspender cancela a consulta pendente e limpa seu contexto. Ao voltar, consulte novamente. Nenhum resultado é persistido em disco.

Uma recusa HTTP pode decorrer de permissão ou tag mesmo com senha válida. O aplicativo distingue motivos conhecidos de negação sem mostrar a mensagem bruta do broker. Não aumente privilégios nem desabilite TLS para contornar falhas; confirme URL, CA e direitos com o responsável pelo ambiente.

1. Selecione o perfil, confira ambiente e vhost e clique em Conectar. Aguarde o estado HTTPS Verificado e mantenha o aplicativo em primeiro plano.
2. No painel Informações administrativas, clique em Consultar informações para ler as versões ou em Listar vhosts para receber a lista visível.
3. Confira fonte, vhost atual, data e eventuais erros. Use Cancelar consulta durante uma requisição; para atualizar o resultado, execute novamente a mesma ação.
4. Para trocar o vhost da sessão, clique em Usar este vhost ao lado do nome que deseja na lista. A seleção vale para esta sessão. Conectar novamente usa o vhost salvo no Endpoint AMQPS. Para mudar esse padrão, edite o perfil.
5. A troca encerra a conexão AMQPS anterior antes de abrir a nova. Se o estado da conexão anterior ficar incerto, o aplicativo encerra os recursos locais e interrompe a troca. Verifique o broker antes de iniciar outra sessão. O painel mostra o vhost solicitado e informa quando o broker confirma o acesso. Uma recusa mantém o vhost solicitado sem voltar ao anterior.
6. A abertura pode gerar registros no broker. Confira o ambiente e o nome exato antes da troca. O aplicativo mantém a verificação HTTPS da mesma sessão e invalida as listas anteriores. Clique em Listar vhosts para atualizar os nomes.

- O painel não consulta rotas individuais de vhost. As versões de referência testadas apresentaram falhas de paginação e restrições dessas rotas; este recorte usa uma lista completa com limites explícitos. Use Filas na barra lateral para consultar filas do vhost ativo.

<a id="criar-perfil"></a>

## Criar um perfil local

Um perfil reúne os endereços e a identificação de um ambiente. Ele fica neste dispositivo; não cria um broker, usuário, fila ou recurso no RabbitMQ.

Em Conexões, clique em Novo perfil. Complete o formulário descrito a seguir e clique em Salvar perfil. Aguarde o resultado antes de repetir a operação.

| Campo ou função | Como usar / para que serve | Exemplo fictício |
| --- | --- | --- |
| Nome do perfil | Use um nome que identifique claramente o ambiente. É obrigatório, tem limite de 120 e não aceita espaços no início ou fim nem caracteres de controle. | Equipe — Homologação |
| Ambiente | Escolha Desenvolvimento, Homologação, Produção ou Outro. Produção aparece com texto e símbolo de alerta para ajudar a reconhecer o contexto; a escolha não muda permissões do broker. | Homologação |
| Endpoint HTTPS | Informe a URL base HTTPS do acesso administrativo, com host e porta corretos. Pode incluir o prefixo do seu proxy, por exemplo /rabbitmq; o teste acrescenta /api/whoami a esse prefixo. Não informe a URL final /api/whoami neste campo. É independente do AMQPS e tem limite de 2048. Não use usuário/senha na URL, espaços, barra invertida, query (?) ou fragmento (#). | https://broker.exemplo:15671 |
| Endpoint AMQPS | Informe a URL AMQPS com host e porta corretos (padrão 5671). É independente do HTTPS; limite de 2048, sem credenciais, query, fragmento, barra invertida ou espaços literais. Sem caminho ou /%2F usa o vhost /. Para outro vhost, use um único segmento com barras codificadas como %2F: /equipe%2Fpedidos significa equipe/pedidos. Uma barra final isolada / representa nome vazio e é rejeitada pelo teste. Vhost não vazio de até 255 bytes UTF-8, sem caracteres de controle; espaços que façam parte do nome precisam de %20. Não codifique duas vezes: /literal%252F significa o nome literal%2F. | amqps://broker.exemplo:5671/equipe%2Fpedidos |
| Vhost AMQPS interpretado | É uma prévia somente de leitura, calculada a partir do Endpoint AMQPS. Confira o nome exato antes de salvar/testar; a prévia não abre conexão e não comprova que o vhost existe. Endpoint inválido para o teste indica que você deve revisar o formato. Perfis antigos fora do recorte continuam legíveis/editáveis, sem correção automática. | — |
| Confiança TLS | Escolha CAs padrão do aplicativo ou CA personalizada (PEM). Na edição, Manter configuração atual preserva a escolha salva. O modo padrão usa as CAs do runtime do aplicativo, que podem diferir das do sistema; o personalizado usa exclusivamente o bundle escolhido, sem alterar o sistema. A mesma escolha de CA vale para HTTPS e AMQPS desse perfil; confira o bundle adequado aos dois servidores, que podem ser diferentes. | — |
| Selecionar CA PEM | No modo CA personalizada (PEM), clique para escolher pelo diálogo do sistema um arquivo contendo apenas certificados CA públicos. Até 256 KiB e 16 certificados. Não selecione chave privada, certificado de cliente, PFX/PKCS#12 ou certificado de servidor que não seja CA. Confira a origem da CA antes de confiar nela. | — |
| Fingerprints da CA selecionada | Compare os identificadores SHA-256 com os fornecidos pelo responsável pelo ambiente. A seleção não grava o perfil: clique em Salvar perfil para importar uma cópia. Ela expira em dez minutos e é descartada ao fechar o formulário. Cancelar o seletor não altera a seleção anterior. | — |
| Usuário | Informe o nome de usuário do broker, respeitando maiúsculas, minúsculas e espaços que façam parte dele. É obrigatório, tem limite de 256 e não aceita caracteres de controle. Salvar não cria o usuário nem valida suas permissões. Para testar HTTPS com Basic, o usuário não pode conter dois-pontos e usuário/senha precisam ser texto UTF-8 válido; valores incompatíveis geram erro antes da rede. | usuario_da_equipe |
| Senha | No cadastro, escolha Informar senha ou Sem senha por enquanto. Na edição, escolha Manter senha atual, Substituir senha ou Remover senha. Essa seleção define se o próximo salvamento mantém, troca ou remove o segredo local. | — |
| Armazenamento da senha | Quando Informar/Substituir senha estiver selecionado, use Somente nesta execução. A senha fica temporariamente no aplicativo e precisa ser redigitada após sair completamente. Protegida pelo sistema operacional permanece desabilitada enquanto a proteção do dispositivo não estiver comprovada. | — |
| Nova senha | Digite a senha quando escolher Informar/Substituir senha. O campo é obrigatório nesse modo, tem limite de 4096 e não aceita o caractere NUL. O valor fica mascarado e é descartado do formulário após envio, inclusive quando salvar falha; redigite-o para tentar novamente. Nenhuma senha existente é preenchida de volta. | — |

- Nome, endereços e usuário são armazenados localmente. A senha no modo em memória não é gravada no arquivo de perfis.
- Há limite de 50 perfis e 2 MiB de configuração. Os limites de texto contam unidades de texto; alguns símbolos podem ocupar mais de uma.
- Os números de porta dos exemplos não configuram o servidor. Confirme os endereços reais, os protocolos e o vhost com o responsável pelo ambiente. Os testes só usam dados salvos, encerram suas conexões e não ativam sessão.
- Salvar perfis nesta versão usa um novo formato de configuração, que versões anteriores podem não ler. Ao converter um arquivo antigo válido, o aplicativo preserva um backup do original. Não tente voltar de versão regravando o arquivo manualmente; solicite orientação ao responsável pelo projeto.

<a id="selecionar-e-recarregar"></a>

## Selecionar um perfil e recarregar a lista

Clique em um perfil para ver nome, ambiente, endpoints, usuário, confiança TLS e situação da senha. Selecionado identifica apenas o item da tela; não significa Conectado. O resumo mostra as fingerprints de CAs personalizadas, sem expor o caminho do arquivo.

Disponível somente nesta execução significa que o aplicativo ainda mantém uma senha temporária. Não disponível nesta execução significa que você deve informar uma senha ao editar, se quiser mantê-la na execução atual. Nenhuma dessas indicações comprova autenticação no broker.

Recarregar lista lê novamente os perfis locais. Não consulta o RabbitMQ e não é um teste de conectividade. A seleção pode desaparecer se o perfil tiver sido removido. Alterações externas na configuração invalidam senhas transitórias para evitar reaproveitá-las em um perfil modificado.

O resultado de Testar HTTPS vale para o perfil salvo e o instante indicados. Ao editar, remover ou trocar de perfil, sair da página ou fechar/recarregar a janela, testes em andamento são cancelados ou invalidados e o resultado antigo deixa de ser apresentado como válido. Alterações externas são detectadas ao ler a configuração ou concluir o teste.

<a id="editar-e-cancelar"></a>

## Editar um perfil e descartar alterações

Selecione o perfil e clique em Editar perfil. O formulário mostra os dados locais, sem revelar a senha atual. Ajuste os campos e clique em Salvar perfil.

Manter senha atual preserva o segredo existente, se houver. Essa opção não recupera uma senha perdida ao encerrar o aplicativo. Substituir senha exige digitar uma nova senha e escolher o armazenamento. Remover senha só remove o segredo local após salvar; não altera a senha do usuário no RabbitMQ.

A confiança TLS é independente da senha. Manter configuração atual preserva a CA salva. Para removê-la, escolha CAs padrão do aplicativo e salve; para substituir, escolha CA personalizada (PEM), selecione outro arquivo e salve. A remoção só muda o perfil, sem remover certificados do sistema.

1. Para desistir, clique em Cancelar ou pressione Escape. Se houver alterações, o aplicativo oferece Continuar editando ou Descartar alterações.
2. A senha digitada é descartada já na tentativa de fechar. Mesmo ao escolher Continuar editando, será necessário redigitá-la se você quiser substituí-la.
3. Descartar alterações fecha o formulário sem salvar os dados editados. Após salvar ou fechar, você pode voltar a outras páginas. O formulário aberto mantém o foco dentro dele.

- Antes de usar Recarregar ou Forçar recarga no menu Visualizar, salve o que desejar manter. Recarregar a janela descarta formulários não salvos; a confirmação de descarte do formulário não protege contra toda recarga ou encerramento.

<a id="remover-perfil"></a>

## Remover um perfil local

Selecione o perfil e clique em Remover perfil. Confira nome, ambiente e endpoints no diálogo do sistema. Cancelar é a opção padrão; confirme Remover perfil somente se quiser excluí-lo deste dispositivo.

A remoção apaga o cadastro local e o segredo associado. Não remove filas, mensagens, exchanges, usuários ou qualquer recurso do broker. Não há desfazer ou lixeira de perfis; para voltar a usá-lo, cadastre-o novamente.

Se a configuração mudar enquanto o diálogo estiver aberto, a remoção poderá falhar com conflito. Recarregue a lista e confira novamente o perfil, sem presumir que ele foi removido.

<a id="ca-e-teste-https"></a>

## Configurar CA e testar HTTPS

O teste HTTPS verifica o acesso administrativo de um perfil salvo. Requer Management API acessível por HTTPS e autenticação usuário/senha. Consulta somente /api/whoami, esperando a identidade cadastrada; não cria ou remove recursos, publica/consome mensagens ou ativa uma sessão.

CAs padrão e CA personalizada são opções de confiança distintas. No modo personalizado, apenas o bundle escolhido é usado; ele substitui as CAs padrão para esse perfil. Escolher um arquivo não importa certificados no sistema. Salvar copia seu conteúdo público validado, sem depender do caminho original nas próximas execuções.

O aplicativo usa validação de cadeia, validade e identidade do servidor, com TLS 1.2 ou superior. Não há opção de certificado inválido, downgrade para HTTP ou promessa de verificação automática de revogação. Importar um PEM válido não comprova TLS de um servidor; essa verificação acontece no teste.

1. Cadastre ou selecione um perfil e abra Editar perfil. Configure os endpoints e o usuário corretos; mantenha uma senha disponível em Somente nesta execução.
2. Para uma CA própria, escolha CA personalizada (PEM), clique em Selecionar CA PEM e confira as fingerprints. Cancelar o diálogo mantém a seleção anterior; Cancelar/Descartar o formulário não grava o perfil.
3. Clique em Salvar perfil. A senha digitada é descartada do formulário e fica somente no aplicativo durante a execução. A CA pública pode persistir; a senha em memória não fica no arquivo nem no backup.
4. No resumo do perfil salvo, clique em Testar HTTPS. Nada é testado automaticamente ao abrir, selecionar ou salvar.
5. Aguarde o resultado ou clique em Cancelar teste HTTPS. O teste tem prazo total de dez segundos. Alterar/remover perfil, sair da página ou fechar/recarregar janela cancela ou invalida uma execução antiga.
6. Em caso de sucesso, confira a data do último teste. Autenticação HTTPS verificada não significa sessão ativa, saúde do cluster, versão homologada, acesso AMQPS ou permissão sobre recursos.

- Apenas uma execução de teste por janela, compartilhada entre HTTPS e AMQPS. Aguarde ou cancele a modalidade em andamento antes de iniciar a outra. Não há retry automático; nova tentativa exige ação explícita.
- Não há proxy corporativo configurável, mTLS ou OAuth neste recorte. Respostas comprimidas ou fora dos limites/formato do probe inicial são rejeitadas com diagnóstico, sem alegar sucesso.
- Na edição, mudar ou remover a CA não altera o segredo se Senha estiver em Manter senha atual. O limite total continua sendo 50 perfis/2 MiB, incluindo certificados; bundles grandes podem atingir o tamanho máximo antes de chegar a 50 perfis.

<a id="teste-amqps"></a>

## Testar AMQPS e abertura do vhost

O teste AMQPS verifica TLS, autenticação usuário/senha e abertura AMQP 0-9-1 no vhost do endpoint salvo. Não depende do Management API nem dispara o teste HTTPS. Requer AMQPS acessível, usuário habilitado e acesso ao vhost; a mesma CA do perfil valida cada servidor pela sua própria identidade.

O teste não cria canais, declara recursos, publica, consome ou confirma mensagens. Abre uma conexão transitória real e a encerra antes de concluir. Tentativas de login e conexões podem gerar logs/métricas no broker; cancelar não desfaz efeitos de rede já ocorridos.

1. Cadastre ou selecione o perfil e abra Editar perfil. Confira Endpoint AMQPS, Vhost AMQPS interpretado e Usuário. Configure CA apropriada e informe a senha em Somente nesta execução. Clique em Salvar perfil.
2. No resumo do perfil salvo, confira o vhost novamente e clique em Testar AMQPS. O botão fica indisponível sem senha nesta execução ou enquanto outro teste está em andamento. Não é iniciado ao abrir, salvar ou selecionar perfil.
3. Aguarde ou clique em Cancelar teste AMQPS. Prazo total de 15 segundos, incluindo negociação e fechamento. Alterar/remover perfil, sair da página ou fechar/recarregar janela cancela ou invalida o teste antigo.
4. Autenticação AMQPS e vhost verificados indica abertura aceita no vhost naquele instante e conexão encerrada com confirmação. Confira data/duração; o resultado não é monitoramento contínuo nem sessão ativa.
5. Em caso de erro, revise o diagnóstico e a configuração com o responsável pelo broker. Antes de repetir, confira se está no ambiente certo. Nenhuma tentativa é repetida automaticamente.

- Sem sessão ativa permanece esperado mesmo após sucesso nos dois testes. Isso não prova permissão de criar filas/publicar, saúde de cluster, versão homologada ou que HTTPS e AMQPS pertençam ao mesmo broker.
- O nome do usuário AMQP pode conter dois-pontos; a restrição de Basic é específica do teste HTTPS. Usuário e senha AMQPS precisam ser texto UTF-8 válido, sem NUL.
- Falha TLS exige corrigir CA/identidade/validade; nunca desabilite validação para contornar o problema. Não há mTLS, OAuth, downgrade ou proxy corporativo configurável neste recorte.
- Uma recusa durante negociação pode envolver autenticação ou acesso ao vhost. O aplicativo não apresenta texto bruto do broker nem adivinha a causa quando ela é ambígua. Fechamento não confirmado é um erro separado: os recursos locais são encerrados, mas não é apresentado sucesso pleno.

<a id="senhas-e-privacidade"></a>

## Senhas, privacidade e encerramento

Nesta versão, a senha é mantida somente em memória durante a execução. Após reiniciar completamente o aplicativo, os dados do perfil continuam salvos, mas a senha precisa ser informada novamente. A senha digitada não é exibida no resumo nem devolvida para edição. Nos testes HTTPS/AMQPS, a senha é enviada somente ao respectivo endpoint salvo através de TLS para autenticação. Confira o endereço e a origem da CA antes de testar.

No macOS, fechar a janela pode manter o aplicativo em execução e conservar as senhas temporárias. Para encerrar o processo, use Arquivo → Sair. Nos outros sistemas, fechar a última janela encerra o aplicativo.

O campo mascarado não impede que alguém com acesso ao seu computador ou processo capture dados. Evite incluir senhas em nomes, endereços, capturas de tela ou relatos de problemas. A configuração de perfis contém nomes, endpoints e usuários; não trate esses metadados como um cofre criptografado.

Se um perfil já contiver uma senha protegida salva, a indicação não garante que ela esteja disponível nesta execução. Manter preserva esse registro sem mostrar seu conteúdo; a proteção real continua indisponível nesta versão.

<a id="temas-e-navegacao"></a>

## Temas, navegação e janela

Use Tema na barra lateral para escolher Sistema, Claro ou Escuro. Sistema acompanha a preferência de cores do sistema operacional. A escolha é lembrada neste dispositivo; se o armazenamento da preferência não estiver disponível, você ainda poderá usar o tema durante a execução.

Ao reduzir a janela, a barra lateral fica compacta e mostra ícones. Passe o ponteiro ou foque um ícone para identificar a ação. Expandir navegação ou Abrir preferências de tema abre um painel com nomes e seletor de tema; Escape fecha o painel.

Ajuda abre este guia local, sem navegador ou internet. O índice leva aos tópicos sem trocar a página da aplicação. Voltar ao índice devolve o foco ao primeiro tópico. Sobre o Bunnies mostra versão, licença e autor; Conhecer o autor abre a página do autor no navegador externo.

<a id="menus-e-teclado"></a>

## Menus e teclado

Use Tab e Shift+Tab para percorrer controles e Enter ou Espaço para acionar botões. Pular para o conteúdo leva ao conteúdo principal. O foco visível indica o controle atual; formulários e painéis abertos contêm a navegação por foco.

Ctrl+5 no Windows/Linux ou Cmd+5 no macOS abre Conexões quando você não está digitando em um campo. O atalho não fecha o formulário modal de perfil.

No Windows/Linux, a barra do aplicativo oferece Arquivo, Editar, Visualizar e Janela. No macOS, use os menus nativos no topo da tela; as ações da barra interna foram ocultadas. O menu do aplicativo permite encerrar; File/Arquivo oferece fechar/sair, Edit/Editar oferece edição e View/Visualizar oferece zoom, recarga e tela cheia. Os nomes podem seguir o idioma do sistema.

No Windows/Linux há botões na barra superior para minimizar, maximizar/restaurar e fechar. No macOS, use os itens nativos de Window/Janela e os comandos disponíveis no sistema. Fechar a janela pode manter o processo aberto no macOS; encerrar completamente descarta a senha em memória.

Os atalhos mostrados ao lado de alguns itens de menu não garantem um atalho global implementado. Para essas ações, use os itens de menu; os atalhos de edição nativos dependem do sistema. Controles nativos, leitores de tela e outras plataformas ainda precisam de revisão manual completa.

<a id="resolver-problemas"></a>

## Resolver problemas

Leia o resultado de cada operação. Um erro não significa que os dados foram salvos ou removidos. Se o estado ficar incerto, use Recarregar lista para conferir o arquivo local antes de tentar outra alteração.

- O broker recusou a negociação AMQP: confirme credenciais, vhost e permissão de acesso; a causa pode ser ambígua. Não há fallback automático para guest.
- O fechamento da conexão AMQPS não foi confirmado: o aplicativo encerrou seus recursos locais e não apresentou sucesso. Confira rede/broker antes de repetir. O teste avulso AMQPS tem prazo total de 15 s e não faz reconexão automática; a ação Conectar tem recuperação limitada, descrita em Conectar, acompanhar e encerrar uma sessão.
- Vhost inválido: remova uma barra final isolada ou use /%2F para o padrão /. Barras no nome devem ser %2F e não caminhos com múltiplos segmentos. Revise a prévia antes de salvar.

| Situação | O que fazer |
| --- | --- |
| Novo perfil está desabilitado | Aguarde o carregamento ou a operação atual. Confira se há erro de leitura ou se já existem 50 perfis. Em caso de arquivo inválido, o cadastro fica bloqueado para preservar o original. |
| Revise os campos, protocolos e limites do perfil | Confira nome sem espaços nas pontas, campos obrigatórios, protocolos https:// e amqps://, limites e ausência de credenciais/query/fragmento nas URLs. Se estiver substituindo a senha, digite-a novamente antes de salvar. |
| Os perfis foram alterados ou estão em uso | Feche ou descarte a edição, recarregue a lista e confira os dados antes de editar novamente. Se outra instância estiver gravando, aguarde. Se persistir após encerrar e reabrir o app, solicite suporte; não apague arquivos de bloqueio por tentativa. |
| Arquivo inválido ou versão desconhecida | O aplicativo preserva o original e não faz reset automático. Não exclua o arquivo para contornar o erro. Solicite suporte ao responsável pelo projeto e não compartilhe senhas ou a configuração integral sem revisar os dados. |
| Não foi possível acessar ou gravar os perfis | Confira espaço livre e acesso à pasta de dados do aplicativo. Recarregue a lista para conferir o estado. Se persistir, solicite suporte; não presuma que a gravação ocorreu. |
| Senha desapareceu após reiniciar | É esperado no modo Somente nesta execução. Selecione o perfil, abra Editar perfil, escolha Substituir senha e informe-a novamente. Fechar só a janela no macOS pode não encerrar o processo. |
| Proteção pelo sistema indisponível | Use Somente nesta execução. A opção persistente está desabilitada até validação da proteção por plataforma; não é necessário alterar configurações de segurança ou certificados para cadastrar perfis locais. |
| Texto ou botões não cabem na janela | Use a rolagem do conteúdo ou do formulário. Ajuste o tamanho da janela ou use Visualizar → Tamanho real para restaurar o zoom. O painel compacto permite acessar os nomes dos destinos. |
| CA inválida, grande ou seleção expirada | Use apenas CA pública em PEM, até 256 KiB/16 certificados, sem chave privada ou dados extras. Se a seleção expirou, escolha novamente e salve. Importar uma CA não comprova que um servidor específico seja confiável. |
| Validação TLS falhou | Confira a CA, a cadeia, a validade e se o nome ou IP do endereço corresponde ao certificado do servidor. O aplicativo não oferece ignorar certificado. CAs padrão do aplicativo podem diferir das instaladas no sistema; peça o bundle correto ao responsável pelo ambiente. |
| Autenticação recusada ou permissão negada | Para autenticação recusada, confira usuário/senha e informe novamente a senha nesta execução. Permissão negada indica que o servidor recusou o acesso; consulte o administrador. O teste não concede privilégios nem comprova permissão sobre filas/vhosts. |
| Redirecionamento ou resposta incompatível | Confira a URL base e o prefixo da Management API HTTPS. O teste não segue redirecionamentos. HTML, compressão inesperada, JSON fora do formato/limites ou identidade diferente não são aceitos como autenticação aprovada. |
| Teste cancelado, prazo excedido ou falha de rede | O prazo total é dez segundos, sem repetição automática. Confira disponibilidade/rede e tente novamente manualmente quando apropriado. Cancelar interrompe o teste; não desfaz uma tentativa de login que já tenha chegado ao servidor. |
| Sem sessão ativa mesmo após teste HTTPS | É esperado. Testar HTTPS consulta apenas a identidade autenticada e encerra a conexão; não ativa sessão, testa AMQPS ou libera páginas de broker. O resultado tem data e não é um indicador contínuo de disponibilidade. |
| Conflito ou erro ao converter configuração antiga | O original e um backup válido são preservados. Recarregue a lista e procure suporte se persistir. O aplicativo não sobrescreve backup diferente nem reinicia arquivos inválidos automaticamente; não remova arquivos por tentativa. |

<a id="consultar-filas"></a>

## Listar, pesquisar e detalhar filas

Em Filas, a consulta usa HTTPS Management e o vhost exato da sessão, inclusive quando temporário. Confira perfil, ambiente, vhost e horário. É necessário manter a janela ativa, HTTPS disponível e uma conexão AMQPS estabelecida. Bloqueio do fluxo AMQPS pelo broker permite a leitura se a conexão continua aberta.

As páginas têm até 100 filas. A pesquisa encontra um trecho literal do nome no servidor, com até 255 bytes UTF-8. Alterar o campo não consulta o servidor. Tipo (Nesta página) filtra somente as linhas carregadas e mantém os totais informados pelo broker.

As contagens mostram mensagens prontas, sem confirmação, total e consumidores quando disponíveis. Zero é uma contagem informada. Indisponível indica campo ausente. Detalhes mostram flags, argumentos básicos e até 100 consumidores, com aviso quando a exibição é parcial. Os dados refletem a consulta feita naquele horário.

A listagem para o vhost de nome exato detailed fica indisponível porque o RabbitMQ reserva o caminho para uma consulta global. Nomes exatos . e .. também não podem ser usados como segmentos na rota. Uma fila com um desses nomes pode aparecer na lista, com o detalhe indisponível.

A consulta usa a mesma vaga das leituras administrativas. O prazo total é de 10 segundos. Respostas acima de 256 KiB ou com cabeçalhos acima de 16 KiB são recusadas. O limite local de resposta não limita o trabalho do servidor.

Cancelar consulta, sair de Filas, fechar um detalhe pendente, perder elegibilidade ou mudar de sessão cancela a requisição aplicável. No mesmo contexto, a última lista permanece marcada Desatualizado após pausa ou falha. Uma troca de vhost limpa a lista. Se a página cair fora da faixa, use Voltar à primeira página.

1. Em Conexões, ative a sessão e confirme o vhost. Abra Filas na barra lateral.
2. Clique em Carregar filas. Para pesquisar, preencha Buscar trecho do nome e clique em Buscar filas ou pressione Enter. Use Página anterior ou Próxima página para percorrer a mesma busca.
3. Ative o nome da fila para abrir o detalhe. No vhost detailed, informe o Nome exato da fila e acione Consultar fila. Use Fechar detalhe ou Esc para voltar.

<a id="declarar-fila"></a>

## Criar uma fila classic ou quorum

Em Filas, use Nova fila com janela ativa, HTTPS disponível e AMQPS estabelecido. A declaração usa HTTPS Management, o perfil e o vhost exato exibidos no formulário. Produção tem texto e símbolo de alerta. O endpoint decide as permissões da operação.

As filas são duráveis, não exclusivas e sem exclusão automática. Nome é obrigatório, limitado a 255 bytes UTF-8. O prefixo amq. e os nomes exatos . e .. são reservados neste fluxo. Em detailed, a declaração e a consulta de item estão disponíveis quando autorizadas pelo endpoint. A listagem permanece indisponível.

Para TTL de mensagens (ms) e Limite de mensagens, informe um inteiro decimal de 0 a 2.147.483.647. Campo vazio omite o argumento. Zero é um limite explícito que pode afetar a retenção das mensagens. Policies do broker podem alterar o limite efetivo.

Para configurar dead-letter exchange, ative a opção de DLX. Nome vazio escolhe a exchange padrão. Definir routing key permite informar um valor explícito, inclusive vazio. São necessárias permissão de configuração e leitura na fila e escrita na exchange do mesmo vhost. A ação usa uma exchange existente ou uma referência configurada no broker.

Declaração confirmada significa que o broker aceitou a operação e as propriedades conferem. Uma fila equivalente já existente também pode receber esse resultado. Uma fila incompatível pode gerar recusa ou propriedades divergentes. Use Verificar fila para consultar o item exato.

Parar de aguardar interrompe o trabalho local. Se o envio pode ter ocorrido e a resposta se perdeu, a operação mostra Resultado incerto. Se o broker aceitou e faltou a leitura, a operação mostra Declaração aceita, conferência indisponível. Consulte a fila antes de decidir se envia de novo. A operação tem prazo de 30 segundos e o aplicativo não reenvia automaticamente.

1. Abra Filas, acione Nova fila e informe o nome e o tipo classic ou quorum.
2. Preencha os argumentos desejados, confira perfil, ambiente e vhost e acione Declarar fila. Depois de uma possível escrita, carregue a lista novamente para atualizar o snapshot.
3. Feche o formulário ou use Verificar fila para inspecionar os metadados no mesmo contexto.

<a id="limpar-mensagens"></a>

## Limpar mensagens de uma fila

Use Limpar mensagens no detalhe de uma fila classic ou quorum. A operação usa o endpoint HTTPS Management do perfil e o vhost da sessão. O broker exige permissão de leitura na fila. A janela e a sessão precisam estar ativas.

O purge é irreversível. A fila e seus vínculos permanecem. O broker remove mensagens prontas e preserva as entregas ainda sem confirmação. Em quorum, pode remover também mensagens com nova tentativa adiada ou dead-lettering pendente. Novas publicações e reentregas podem alterar a contagem.

O diálogo mostra perfil, ambiente, endpoint HTTPS, vhost e nome completo da fila. Produção aparece com texto e símbolo de alerta. O broker usa o nome no momento da execução. Outro operador pode ter recriado a fila com esse nome após a consulta.

O diálogo expira após 60 segundos. Cancelar ou Esc antes do envio preserva a fila. Após possível envio, Parar de aguardar interrompe a espera local e pode deixar o resultado incerto. Uma limpeza aceita registra o aceite do broker, sem estimar quantas mensagens saíram. O aplicativo nunca repete a limpeza automaticamente.

1. Abra o detalhe pelo nome da fila. No vhost detailed, use Nome exato da fila e Consultar fila.
2. Acione Limpar mensagens. Confira destino e efeito no diálogo nativo e confirme a limpeza somente se corresponderem à operação desejada.
3. Use Verificar fila para consultar a situação atual. Essa leitura não confirma retrospectivamente uma limpeza com resultado incerto. Atualize a lista para obter métricas atuais.

<a id="consultar-exchanges"></a>

## Consultar exchanges e bindings

Exchanges consulta o vhost da sessão ativa pelo endpoint HTTPS Management. A janela precisa estar ativa e a sessão precisa ter HTTPS disponível e AMQPS estabelecido. Consulte os horários da lista, do detalhe e de cada direção para saber quando os dados foram recebidos.

A lista tem até 100 exchanges por página. A busca encontra um trecho literal do nome no broker e aceita até 255 bytes UTF-8. A exchange padrão tem nome AMQP vazio. O detalhe explica os vínculos implícitos de cada fila com seu próprio nome como routing key. Exchanges com prefixo amq. aparecem como reservadas. O indicador Interna representa a propriedade informada pelo broker.

Os bindings de entrada são os que têm a exchange selecionada como destino. Os de saída podem apontar para filas ou outras exchanges. Routing key, identidade do binding e argumentos aparecem como dados da última consulta. A lista mostra até 200 vínculos por direção. Se o endpoint ultrapassar esse limite ou o limite de resposta, o aplicativo sinaliza o limite e recusa a lista inteira.

A consulta pode ser cancelada. Navegar para outra tela, trocar de vhost ou perder o contexto descarta a consulta. Os nomes exatos . e .. e o literal amq.default podem aparecer na lista com detalhe indisponível. Os argumentos são exibidos como JSON de leitura, com indicação quando não foram informados ou quando excedem a precisão segura.

1. Abra Exchanges e clique em Carregar exchanges. Para pesquisar, informe Buscar trecho do nome e acione Buscar exchanges ou pressione Enter.
2. Abra o detalhe pelo nome da exchange. Para consultar os vínculos, acione Consultar bindings de entrada ou Consultar bindings de saída.
3. Use Voltar à lista para retornar à exchange selecionada. Se uma página ficar fora da faixa, use Voltar à primeira página.

<a id="declarar-exchange"></a>

## Declarar uma exchange

Em Exchanges, Nova exchange abre o formulário para o vhost da sessão. Confira perfil, ambiente, endpoint HTTPS e vhost, especialmente em produção. O usuário precisa de permissão de configuração sobre o nome da exchange. A declaração envia argumentos vazios e desativa a propriedade interna.

1. Acione Declarar exchange para enviar um pedido. O aplicativo consulta o detalhe depois do aceite e informa se as propriedades conferem. Uma exchange equivalente pode já existir.
2. Se o broker aceitar o pedido e a leitura falhar ou encontrar diferenças, use Verificar exchange para consultar o estado atual.
3. Parar de aguardar interrompe a espera local. Uma perda de resposta após o envio deixa o resultado incerto. Consulte a exchange antes de enviar outro pedido.

| Campo ou função | Como usar / para que serve | Exemplo fictício |
| --- | --- | --- |
| Nome da exchange | Use o nome exato, até 255 bytes UTF-8. O nome vazio, nomes com prefixo amq., os segmentos . e .. e caracteres de controle são indisponíveis. | — |
| Tipo da exchange | direct usa a routing key exata, topic usa padrões, fanout distribui a todos os destinos vinculados e headers usa critérios de cabeçalhos nos bindings. O formulário inicia em direct. | — |
| Durável | Ativado inicialmente. Uma exchange durável conserva sua declaração após reinicialização do broker. | — |
| Exclusão automática | Desativada inicialmente. Quando ativada, o broker pode remover a exchange após a remoção do último binding de saída. | — |

<a id="criar-binding"></a>

## Criar um binding

O binding altera o roteamento no broker. Abra uma exchange compatível e acione Novo binding. Confira perfil, ambiente, vhost, endpoint HTTPS e origem. A operação exige leitura na origem e escrita no destino.

1. Acione Criar binding. Depois do aceite o aplicativo consulta a identidade e as propriedades. Um binding idêntico pode já existir.
2. Se a conferência estiver indisponível ou o resultado for incerto, consulte os bindings de saída antes de reenviar. Cancelar interrompe a espera local.

| Campo ou função | Como usar / para que serve | Exemplo fictício |
| --- | --- | --- |
| Tipo de destino e nome exato | Escolha Fila para classic ou quorum ou Exchange para um dos quatro tipos básicos. Use o nome do recurso no vhost atual. | — |
| Routing key | Use a chave exata, que pode ficar vazia. Direct usa igualdade, topic aceita padrões e fanout e headers roteiam independentemente da chave. | — |
| Argumentos | Use chaves únicas e valores texto, booleano ou inteiro de 32 bits com sinal. Para headers, escolha Todos (all) ou Qualquer um (any) e informe pelo menos um critério. | — |

<a id="publicar-mensagem"></a>

## Publicar mensagem

Abra Publicar ou use Publicar nesta exchange no detalhe de uma exchange. O cabeçalho mostra conexão, ambiente e vhost. A sessão precisa ter AMQPS disponível. A permissão para publicar e o destino são avaliados pelo RabbitMQ no envio.

O aplicativo abre um canal de confirmação por envio. Cada ação publica uma mensagem. Em produção, confira ambiente, conexão, vhost, exchange e routing key no diálogo de revisão.

1. Selecione a exchange padrão ou informe o nome exato de uma exchange nomeada. Digite a routing key, se aplicável.
2. Escolha Texto ou JSON. Informe o payload e confira o contador de bytes UTF-8.
3. Preencha as propriedades necessárias. Use Adicionar header para informar nome, tipo e valor.
4. Selecione Publicar mensagem ou Revisar publicação. Acompanhe o resultado e o destino original abaixo do formulário.

| Campo ou função | Como usar / para que serve | Exemplo fictício |
| --- | --- | --- |
| Exchange | Padrão usa o nome AMQP vazio. Nomeada usa o nome literal da exchange do vhost. | eventos.pedidos |
| Routing key | Use a chave literal, inclusive vazia. Na exchange padrão, a chave identifica o nome exato da fila. | pedido.criado |
| Formato e payload | Texto envia os bytes informados. JSON valida sintaxe e profundidade de até 16 níveis antes de enviar os mesmos bytes. Limite de 1 MiB UTF-8. | {"evento":"pedido.criado"} |
| Content type | Indica o tipo do conteúdo ao consumidor. O formato do editor sugere text/plain ou application/json. | application/json |
| Persistente | Solicita modo de entrega persistente. O efeito depende das filas e das políticas do RabbitMQ. | — |
| Message ID e Correlation ID | Identificadores opcionais de mensagem e correlação. Não tornam o envio idempotente. | evento-123 |
| Headers | Até 64 nomes únicos com valores texto, número ou booleano. Use ponto como separador decimal. As propriedades e headers juntos precisam caber em um frame AMQP completo de 4 KiB. | tentativa (número) = 1 |

- Nome da exchange, routing key, content type e IDs têm até 255 bytes UTF-8 cada. O pedido completo serializado tem até 2 MiB.
- Publicação confirmada significa que o broker confirmou a publicação. O consumidor pode processá-la posteriormente.
- Cancelar espera encerra a espera local. Se o envio já tiver começado, a mensagem pode ter chegado ao broker.
- O rascunho e os resultados ficam em memória. Ao sair com edição pendente, o aplicativo solicita confirmação.

| Situação | O que fazer |
| --- | --- |
| Mensagem sem rota | Revise a exchange, a routing key e os bindings do vhost. O broker devolveu a mensagem. |
| Publicação rejeitada | Verifique a permissão e o destino. Um nack do broker pode ocorrer após entrega parcial. Confira os efeitos antes de tentar novamente. |
| Resultado incerto | A mensagem pode ter chegado. Reconheça o resultado e considere o risco de duplicação. Uma nova tentativa exige sua confirmação. |
| Publicação indisponível ou canal ocupado | Confira a conexão AMQPS e o fluxo. Aguarde o encerramento do canal anterior antes de publicar novamente. |

<a id="funcoes-de-broker"></a>

## Funções adicionais ainda indisponíveis

Os itens a seguir descrevem o propósito planejado das funções, não instruções de uso de funções já entregues. Seus formulários e efeitos serão documentados junto de cada implementação aprovada.

| Campo ou função | Como usar / para que serve | Exemplo fictício |
| --- | --- | --- |
| Exclusão condicional de filas | A exclusão de filas permanece pendente de uma forma verificável de aplicar as condições no broker. | — |
| Alterações em exchanges e bindings | Excluir exchanges e remover bindings depende de entregas próprias. A tela Exchanges permite criar e consultar bindings. | — |
| Administração avançada e produtividade | Usuários, permissões, policies, operações em lote, favoritos e ferramentas avançadas dependem de planejamento e entregas posteriores. Não estão disponíveis nesta versão. | — |
