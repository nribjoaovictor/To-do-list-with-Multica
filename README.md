# To-do List with Multica

Aplicação web de gerenciamento de tarefas desenvolvida com React, TypeScript e Vite, utilizando agentes de inteligência artificial coordenados pelo Multica.

## 1. Sobre o projeto

Este projeto foi desenvolvido como parte de uma atividade acadêmica sobre **orquestração e observabilidade de agentes de IA**. A proposta consiste em construir uma aplicação To-do List e experimentar um fluxo de desenvolvimento orientado a tarefas, com planejamento, delegação, execução, revisão e integração de código.

O objetivo acadêmico é construir uma aplicação funcional e observar como agentes de IA colaboram no desenvolvimento de software sob supervisão humana.

## 2. Tecnologias

| Tecnologia | Finalidade |
|---|---|
| React | Construção da interface |
| TypeScript | Tipagem estática e organização do código |
| Vite | Ambiente de desenvolvimento e build |
| CSS | Estilização e responsividade |
| Playwright | Testes de ponta a ponta no Chromium |
| LocalStorage | Persistência local das tarefas no navegador |
| Git e GitHub | Versionamento e revisão de código |
| Multica | Orquestração e acompanhamento dos agentes |
| Codex CLI | Execução das tarefas de desenvolvimento |
| WSL / Ubuntu | Ambiente local de execução |
| GitHub CLI | Autenticação e operações com o GitHub |

A aplicação funciona no navegador, sem backend ou banco de dados externo.

## 3. O que é o Multica?

O [Multica](https://multica.ai) é uma plataforma de gerenciamento e orquestração de agentes de inteligência artificial. Permite organizar projetos em issues, atribuir responsabilidades, configurar dependências e acompanhar as execuções dos agentes.

Neste projeto, o Multica Cloud foi utilizado em conjunto com um runtime local no WSL. O Multica não substitui o Codex: ele coordena o trabalho, enquanto o Codex executa as tarefas de desenvolvimento.

| Conceito | Descrição |
|---|---|
| Workspace | Ambiente que reúne projetos, agentes e tarefas |
| Agent | Entidade configurada com instruções e runtime |
| Runtime | Ambiente de execução das ferramentas de IA |
| Daemon | Serviço local que conecta o computador à plataforma |
| Issue | Unidade de trabalho com requisitos e critérios de aceitação |
| Run | Execução de uma tarefa pelo agente |
| Skill | Conjunto reutilizável de instruções especializadas |
| Observabilidade | Acompanhamento de estados, registros, resultados e falhas |

## 4. O que é o Codex?

O Codex CLI é uma ferramenta de desenvolvimento assistido por IA da OpenAI que opera no terminal. Pode analisar repositórios, criar e modificar arquivos, executar comandos e testes e auxiliar na resolução de problemas.

Neste projeto, foi utilizado como runtime dos agentes configurados no Multica.

## 5. Organização dos agentes

| Agente | Responsabilidade |
|---|---|
| Mika | Planejar o projeto, criar issues, organizar dependências, delegar tarefas e acompanhar resultados |
| Codex Developer | Implementar funcionalidades, executar verificações, registrar alterações e publicar Pull Requests |
| Desenvolvedor humano | Definir requisitos, configurar acessos, supervisionar resultados, revisar entregas e autorizar a execução |

Mika e Codex Developer são agentes distintos configurados sobre o runtime Codex. A execução foi planejada de forma sequencial para reduzir conflitos e garantir que cada tarefa partisse da versão integrada da anterior.

```mermaid
flowchart TD
    A[Desenvolvedor humano] --> B[Multica / Mika]
    B --> C[Projeto e issues]
    C --> D[Codex Developer]
    D --> E[Runtime Codex no WSL]
    E --> F[Implementação e testes]
    F --> G[GitHub / Pull Request]
    G --> H[Revisão e merge]
    H --> C
```

## 6. Configuração do ambiente

### 6.1. Pré-requisitos

- Node.js e npm (versões compatíveis com o projeto).
- Git e uma conta no GitHub.
- Conta no Multica.
- Codex CLI instalado e autenticado.
- WSL com Ubuntu, para reproduzir o ambiente utilizado neste projeto.

### 6.2. Codex CLI

```bash
npm install -g @openai/codex
codex --version
codex
```

A autenticação deve ser concluída antes de conectar o runtime ao Multica. O material de referência da atividade informa a versão mínima 0.100.0 do Codex; consulte a documentação oficial para requisitos atualizados.

### 6.3. Multica CLI

No Multica, foi criado o workspace **To-do List Multica**, com prefixo de issues `TODO`. A opção de conexão pelo terminal foi utilizada para conectar o computador.

Para reproduzir a instalação em Linux/WSL, baixe e revise o script oficial antes de executá-lo:

```bash
curl -fsSL https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.sh -o /tmp/multica-install.sh
less /tmp/multica-install.sh
bash /tmp/multica-install.sh
multica version
multica setup
```

Verifique a autenticação e o daemon:

```bash
multica auth status
multica daemon status
```

O daemon precisa permanecer ativo durante as execuções. Para diagnóstico, podem ser utilizados `multica daemon logs -f` e `multica daemon restart`.

### 6.4. Integração com o GitHub

Foi criado o repositório [To-do-list-with-Multica](https://github.com/nribjoaovictor/To-do-list-with-Multica). A integração foi configurada pela área Settings → Code do Multica, vinculando o repositório ao workspace.

A integração permite acompanhar Pull Requests e CI, mas não substitui as credenciais Git do runtime local para publicação de código.

### 6.5. Configuração dos agentes

O agente inicial Mika foi configurado com o runtime Codex e modelo padrão do provedor. Posteriormente, foi criado o agente Codex Developer, responsável pela implementação.

As instruções do desenvolvedor priorizaram os critérios de aceitação, boas práticas, testes, acessibilidade, responsividade e registro das alterações. Foi adotado um fluxo de execução de uma tarefa por vez.

## 7. Planejamento do desenvolvimento

O planejamento foi solicitado ao Mika por meio do chat do Multica. O agente organizou o projeto em sete issues, com prioridades, critérios de aceitação e dependências.

| Issue | Escopo |
|---|---|
| TODO-1 | Configurar a base React, TypeScript e Vite |
| TODO-2 | Implementar cadastro, edição, exclusão e conclusão de tarefas |
| TODO-3 | Adicionar filtros por status e prioridades |
| TODO-4 | Persistir tarefas com LocalStorage |
| TODO-5 | Refinar a interface e a responsividade |
| TODO-6 | Executar testes e validar a aplicação |
| TODO-7 | Documentar execução e testes no README.md |

### Estratégia de execução

Inicialmente, apenas a TODO-1 foi autorizada. Após a implementação e a resolução de um problema de autenticação, o primeiro Pull Request foi revisado e integrado à `main`.

As TODO-2 e TODO-3 foram conduzidas individualmente para acompanhar o comportamento dos agentes e a movimentação das issues no Kanban. A execução da TODO-3 ficou condicionada à integração da TODO-2.

As TODO-4, TODO-5 e TODO-6 foram integradas em sequência à `main`, nos PRs #4, #5 e #6. A TODO-7 dependia da conclusão da TODO-6 e partiu da `main` com a suíte de testes já integrada.

## 8. Orquestração e observabilidade

O quadro Kanban do Multica permite acompanhar o ciclo de vida das tarefas:

```mermaid
flowchart LR
    A[Backlog] --> B[Todo] --> C[In Progress] --> D[In Review] --> E[Done]
```

- **Backlog:** tarefas planejadas ainda não liberadas.
- **Todo:** tarefas disponíveis para execução.
- **In Progress:** tarefas em implementação.
- **In Review:** entregas aguardando revisão.
- **Done:** tarefas finalizadas.


O Mika organizou as dependências e a delegação no Multica. A coordenação liberou as issues em sequência conforme a revisão e a integração da entrega anterior. O Codex Developer iniciou a execução em **In Progress**, trabalhou em uma branch própria a partir da `main`, executou as verificações locais e abriu um PR individual para a `main`. A entrega seguiu para **In Review**, com o merge e o encerramento sob responsabilidade da coordenação.

Para rastrear uma entrega, abra o projeto **To-do List** no Multica e selecione a issue no Kanban pelo identificador `TODO-N`.

1. Consulte na issue o status, o responsável, os critérios de aceitação e as dependências.
2. Abra a execução do **Codex Developer** no histórico da issue para acompanhar a atividade. No comentário de entrega, confira os comandos executados, os resultados, as limitações e os anexos.
3. Abra o PR vinculado para conferir o diff, os commits e as verificações disponíveis no GitHub. O identificador da issue no título do PR, como `TODO-6`, permite o vínculo pela integração do Multica.

A TODO-6 reúne os resultados dos testes e as capturas de desktop e celular emulado no comentário de entrega. O código da suíte está no [PR #6](https://github.com/nribjoaovictor/To-do-list-with-Multica/pull/6).

## 9. Problema encontrado e solução

Durante a TODO-1, o Codex implementou a estrutura inicial e criou o commit `57b57bc`. Entretanto, o push retornou HTTP 403, pois o runtime utilizava uma conta GitHub diferente da proprietária do repositório, sem autorização para aquela operação.

O Mika diagnosticou a origem do erro, confirmou a preservação do commit local e orientou a correção das credenciais. A solução consistiu em instalar o GitHub CLI no WSL e autenticar a conta com acesso de escrita:

```bash
sudo apt update
sudo apt install gh -y
gh auth login --hostname github.com --git-protocol https --web
gh auth setup-git --hostname github.com
gh api user --jq .login
gh api repos/nribjoaovictor/To-do-list-with-Multica --jq .permissions.push
```

O último comando deve retornar `true`. No WSL, caso o navegador não abra automaticamente, é possível concluir a autenticação em https://github.com/login/device usando o código temporário exibido no terminal.

Após a correção, a branch original foi publicada sem recriar a implementação. O [PR #1](https://github.com/nribjoaovictor/To-do-list-with-Multica/pull/1) foi aberto e integrado à `main`.

Esse episódio demonstrou a importância da supervisão humana, do diagnóstico de falhas e da preservação do trabalho dos agentes.


## 10. Funcionalidades da aplicação

- Cadastrar, editar e excluir tarefas.
- Concluir e reabrir tarefas.
- Filtrar tarefas por status entre todas, pendentes e concluídas.
- Atribuir prioridades baixa, média ou alta.
- Usar a interface responsiva em telas de diferentes tamanhos.

A aplicação salva título, status e prioridade em JSON no LocalStorage, sob a chave `todo-list.tasks`. As tarefas permanecem ao recarregar ou reabrir a aplicação no mesmo navegador, perfil e origem. Limpar os dados do site apaga as tarefas. Cada origem tem seu próprio armazenamento, de modo que endereços com portas diferentes podem mostrar listas distintas. Se o navegador impedir o acesso ao armazenamento, ainda é possível usar a lista durante a sessão atual.

## 11. Como executar a aplicação

Para executar localmente, use Git, npm e uma versão do Node.js compatível com o `package.json` (20.x a partir de 20.19.0, ou 22.12.0 ou superior). O Multica e o Codex fazem parte do fluxo de desenvolvimento.

```bash
git clone https://github.com/nribjoaovictor/To-do-list-with-Multica.git
cd To-do-list-with-Multica
npm ci
npm run dev
```

Abra o endereço informado pelo Vite no terminal, normalmente `http://localhost:5173`.

Para verificar os tipos e gerar o build de produção em `dist/`, execute:

```bash
npm run build
```

## 12. Estrutura do projeto

- `src/App.tsx` contém a interface e os fluxos de tarefas.
- `src/App.css` define os estilos e o layout responsivo.
- `src/taskStorage.ts` lê e grava tarefas no LocalStorage.
- `tests/tasks.spec.ts` contém os testes de ponta a ponta.
- `playwright.config.ts` configura o Chromium e o servidor usado pelos testes.

## 13. Testes e validação

Após executar `npm ci`, instale o Chromium do Playwright e rode a suíte:

```bash
npx playwright install chromium
npm test
```

No Linux, caso faltem bibliotecas do sistema para abrir o Chromium, use `npx playwright install --with-deps chromium`. O Playwright inicia o Vite automaticamente em `http://127.0.0.1:4173`. Essa porta precisa estar livre.

A suíte cobre quatro cenários:

1. Validação do título e cadastro com as três prioridades.
2. Edição do título e da prioridade e exclusão da tarefa selecionada.
3. Conclusão, reabertura e filtragem por status.
4. Restauração de título, status e prioridade após recarregar, com preservação das exclusões.

Na TODO-6, os quatro testes passaram no Chromium e `npm run build` foi concluído. A inspeção visual verificou o layout, o foco visível por teclado e a ausência de rolagem horizontal em 1440 × 900 e em 390 × 844. A resolução móvel foi emulada no Chromium.


### Resultados dos testes

Os testes automatizados foram executados utilizando o Playwright, validando os principais fluxos da aplicação.

| Cenário testado | Resultado |
|---|---|
| Validação do título e cadastro com as três prioridades | Aprovado |
| Edição de título, prioridade e exclusão de tarefas | Aprovado |
| Conclusão, reabertura e filtragem por status | Aprovado |
| Persistência dos dados após recarregar a página | Aprovado |

**Resultados gerais:**

- Testes executados: 4
- Testes aprovados: 4
- Testes reprovados: 0
- Taxa de sucesso: 100%
- Tempo total de execução: 2,2 segundos

Todos os cenários automatizados foram aprovados, validando as funcionalidades testadas e a persistência dos dados utilizando LocalStorage.


## Evidências de desenvolvimento

Durante o desenvolvimento, foram registradas capturas de tela das principais etapas de planejamento, orquestração, execução e validação do projeto utilizando o Multica e o Codex.

### Configuração do workspace

![Workspace do Multica](docs/screenshots/01-multica-workspace.png)

### Planejamento e definição das issues

![Planejamento do projeto](docs/screenshots/02-project-planning.png)

### Organização inicial do backlog

![Backlog inicial](docs/screenshots/03-initial-backlog.png)

### Integração com o GitHub

![Primeiro Pull Request](docs/screenshots/04-first-pull-request.png)

### Execução das tarefas pelo Codex

![Execução do agente](docs/screenshots/05-agent-execution.png)

### Revisão das implementações

![Issue em revisão](docs/screenshots/06-issue-review.png)

### Acompanhamento do desenvolvimento

![Progresso do desenvolvimento](docs/screenshots/07-development-progress.png)

### Resultados dos testes automatizados

![Testes automatizados](docs/screenshots/08-playwright-tests.png)

### Aplicação final

![Interface da aplicação](docs/screenshots/09-final-application.png)


## 15. Considerações finais

O projeto demonstra um fluxo de desenvolvimento orientado a tarefas no qual agentes de IA podem atuar de maneira coordenada. A divisão de responsabilidades, o controle de dependências, o acompanhamento pelo Kanban e a integração via Pull Requests permitem organizar e supervisionar o trabalho.

A experiência também evidencia que a autonomia dos agentes depende de um ambiente corretamente configurado, permissões adequadas e critérios de aceitação claros.

## 16. Referências

- [Multica](https://multica.ai)
- [Integração do Multica com GitHub](https://multica.ai/docs/github-integration)
- [Repositório do Multica](https://github.com/multica-ai/multica)
- [Codex CLI](https://github.com/openai/codex)
- [GitHub CLI — autenticação](https://cli.github.com/manual/gh_auth)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)

## Autor

**João Victor Nascimento Ribeiro**  
Sistemas de Informação — Instituto Federal do Espírito Santo (Ifes), Campus Serra.
