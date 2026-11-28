# Bunnies

Aplicação exclusivamente desktop para administração do RabbitMQ em Windows, Linux e
macOS. O projeto está em modernização incremental. Já permite organizar perfis
locais, configurar CA e testar autenticação HTTPS/AMQPS, usar temas e consultar a Ajuda
offline. Conectar mantém AMQPS e verifica HTTPS periodicamente. O painel de leitura
consulta versões informadas, lista até 200 vhosts visíveis em 256 KiB por HTTPS
e permite trocar temporariamente o vhost da sessão. Em **Filas**, é possível
listar e detalhar filas, declarar classic e quorum e limpar mensagens com
confirmação. Em **Exchanges**, é possível listar, pesquisar e detalhar exchanges,
declarar os quatro tipos básicos, consultar bindings de entrada e saída e criar
bindings para filas ou exchanges no vhost ativo. Em **Publicar**, é possível
enviar uma mensagem Texto ou JSON por AMQPS e acompanhar a confirmação, a
falta de rota, a rejeição ou a incerteza do resultado.

## Para usar o aplicativo

Leia o **[Guia do usuário](docs/10-user-guide/README.md)**: primeiros passos,
explicação de cada campo, cadastro/edição/remoção de perfis, senhas em memória,
CA/testes HTTPS/AMQPS, sessão e reconexão limitada, consultas e troca de vhost,
filas, exchanges, bindings, publicação, temas, menus, teclado e solução de problemas. O mesmo guia está na aba **Ajuda**,
na barra lateral do aplicativo, e funciona offline.

Esta é uma versão em desenvolvimento, sem instaladores publicados ou atualização
automática. Testes locais foram feitos em macOS arm64; demais alvos ainda precisam
de homologação. Salvar ou selecionar um perfil não inicia conexão. Os testes
HTTPS/AMQPS são explícitos e não ativam sessão. A persistência protegida de senhas
continua pendente.

## Estado e histórico

[PROJECTS_STATUS.md](PROJECTS_STATUS.md) registra tarefas concluídas, pendências,
decisões, aprovações e testes. Deve ser lido e atualizado em toda Task, conforme
[AGENTS.md](AGENTS.md).

## Desenvolvimento

Usar Node **24.22.1** e npm **11.19.1**. Com nvm:

```bash
nvm install
nvm use
npm ci
npm start
```

```bash
npm run check
npm run package
npm run smoke:package
node tools/testing/profiles.cjs
```

O pacote é gerado em `out/` para o SO/CPU local. O smoke abre esse executável com
um perfil temporário, sem conectar ao RabbitMQ. Inclui verificações da fronteira
Electron, CSP, IPC e recriação da janela. Ele não homologa os outros sistemas
ou a segurança de release. Não há publicação automática.

Consultar [comandos e convenções](docs/06-development/coding-standards.md),
[estado atual](docs/05-roadmap/current-stage.md),
[arquitetura](docs/03-architecture/architecture.md) e
[roadmap](docs/05-roadmap/roadmap.md). As instruções de continuidade e aprovação estão
em [AGENTS.md](AGENTS.md).

## Licença

[MIT](LICENSE).

Resultados locais e limitações: [Etapa 2B](docs/07-testing/desktop-boundary-2b.md),
[perfis 4A.1](docs/07-testing/profiles-4a1.md) e
[guia/Ajuda DOC.1](docs/07-testing/help-doc1.md).

## Manutenção do guia

A fonte única é [guide.json](docs/10-user-guide/guide.json), incluída na Ajuda local.
Ao mudar uma funcionalidade ou formulário, atualize o conteúdo e execute:

```bash
npm run docs:generate
npm run docs:check
```

O Markdown do guia é gerado; `npm run check` também verifica sincronização. Registre
a alteração e as verificações em [PROJECTS_STATUS.md](PROJECTS_STATUS.md).
