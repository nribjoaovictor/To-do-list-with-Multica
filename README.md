# To-do List with Multica

Aplicação web de gerenciamento de tarefas desenvolvida com React, TypeScript e Vite, utilizando agentes de inteligência artificial coordenados pelo Multica.

## 1. Sobre o projeto

Este projeto foi desenvolvido como parte de uma atividade acadêmica sobre **orquestração e observabilidade de agentes de IA**. A proposta consiste em construir uma aplicação To-do List e experimentar um fluxo de desenvolvimento orientado a tarefas, com planejamento, delegação, execução, revisão e integração de código.

O objetivo não é apenas produzir uma aplicação funcional, mas compreender como agentes de IA podem colaborar no desenvolvimento de software sob supervisão humana.

## 2. Tecnologias

| Tecnologia | Finalidade |
|---|---|
| React | Construção da interface |
| TypeScript | Tipagem estática e organização do código |
| Vite | Ambiente de desenvolvimento e build |
| CSS | Estilização e responsividade |
| LocalStorage | Persistência local prevista para as tarefas |
| Git e GitHub | Versionamento e revisão de código |
| Multica | Orquestração e acompanhamento dos agentes |
| Codex CLI | Execução das tarefas de desenvolvimento |
| WSL / Ubuntu | Ambiente local de execução |
| GitHub CLI | Autenticação e operações com o GitHub |

A aplicação foi planejada sem backend ou banco de dados externo, mantendo os dados no navegador.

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

Na etapa seguinte, foi planejada a liberação das TODO-4 a TODO-7 de forma autônoma, respeitando dependências, testes e integração sequencial. A confirmação final dessas entregas depende da conclusão das execuções.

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

Durante o desenvolvimento, foram acompanhados estados das issues, mensagens dos agentes, commits, verificações e Pull Requests. A observabilidade também permitiu identificar uma falha de publicação no GitHub sem perder o código já implementado.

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

Escopo definido para a versão final:

- Cadastro, edição e exclusão de tarefas.
- Marcação de tarefas como concluídas.
- Filtros por status: todas, pendentes e concluídas.
- Prioridades baixa, média e alta.
- Persistência dos dados no LocalStorage.
- Interface intuitiva e responsiva.

As funcionalidades e os resultados finais devem ser conferidos após a integração de todas as issues.

## 11. Como executar a aplicação

```bash
git clone https://github.com/nribjoaovictor/To-do-list-with-Multica.git
cd To-do-list-with-Multica
npm install
npm run dev
```

Abra o endereço informado pelo Vite no terminal, normalmente `http://localhost:5173`.

Para atualizar uma cópia existente:

```bash
git switch main
git pull origin main
npm install
```

Para gerar a versão de produção:

```bash
npm run build
```

Não é necessário instalar o Multica ou o Codex para simplesmente executar a aplicação. Essas ferramentas fazem parte do processo de desenvolvimento.

## 12. Estrutura inicial do projeto

```text
To-do-list-with-Multica/
├── src/
│   ├── types/
│   │   └── task.ts
│   ├── App.tsx
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

Estrutura registrada na TODO-1. Novos componentes, estilos e arquivos de testes poderão ser adicionados pelas demais issues.

## 13. Testes e validação

Na TODO-1, o agente registrou as seguintes verificações:

| Verificação | Resultado informado |
|---|---|
| `npm install` | Dependências instaladas |
| `npm run dev` | Página inicial e módulos React servidos com HTTP 200 |
| `npm run build` | Checagem de tipos e compilação concluídas |

A validação final deverá contemplar cadastro, edição, exclusão, conclusão, filtros, prioridades, persistência após recarregar a página e responsividade. Os resultados da suíte final de testes e seu comando de execução devem ser acrescentados após a TODO-6.

## 14. Participação humana e uso de IA

O desenvolvimento utilizou Mika e Codex Developer para planejamento e implementação, com apoio do ChatGPT na compreensão das ferramentas, elaboração de prompts, configuração do ambiente e documentação.

A participação humana incluiu definição do escopo, criação do repositório e workspace, configuração dos agentes, autorização das tarefas, correção da autenticação e revisão das entregas. O uso de IA não elimina a necessidade de validar o código e os resultados produzidos.

## 15. Considerações finais

O projeto demonstra um fluxo de desenvolvimento orientado a tarefas no qual agentes de IA podem atuar de maneira coordenada. A divisão de responsabilidades, o controle de dependências, o acompanhamento pelo Kanban e a integração via Pull Requests permitem organizar e supervisionar o trabalho.

A experiência também evidencia que a autonomia dos agentes depende de um ambiente corretamente configurado, permissões adequadas e critérios de aceitação claros. A avaliação definitiva da aplicação depende da conclusão e validação das últimas issues.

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
