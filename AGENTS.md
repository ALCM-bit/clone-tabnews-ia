# AGENTS.md

Este arquivo orienta agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br) feita como projeto do [curso.dev](https://curso.dev), desenvolvida com o auxílio de agentes de IA.

## Stack

- **Next.js** com **App Router** (diretório `app/`)
- **React**
- **JavaScript** (sem TypeScript)

As versões exatas estão no `package.json`.

## Comandos

```bash
npm run dev    # servidor de desenvolvimento (next dev)
npm run build  # build de produção (next build)
npm run start  # servidor de produção (next start)

npm test       # sobe o banco, faz o build, sobe o servidor, roda os testes (Vitest) e desliga o servidor

npm run services:up    # sobe o Postgres local (Docker) e espera ficar pronto
npm run services:stop  # para o Postgres local
npm run services:down  # remove o container do Postgres local (apaga os dados)

npm run lint          # verifica o código com ESLint
npm run lint:fix      # corrige automaticamente o que o ESLint conseguir
npm run format        # formata os arquivos com Prettier
npm run format:check  # verifica a formatação sem alterar arquivos
```

## Banco de dados

- **PostgreSQL** rodando no Docker, definido em `infra/compose.yaml`.
- As credenciais do banco local ficam em `.env.development`.
- O acesso ao banco passa por `infra/database.js`.

## Testes

- **Toda rota precisa de um teste E2E** que acessa o servidor e o banco de verdade: o teste faz requisições HTTP ao servidor do Next.js iniciado em `tests/global-setup.js`, que por sua vez consulta o Postgres real. Não use mocks do banco nem do servidor.
- Os testes de cada rota ficam em `tests/` espelhando o caminho da rota, com um arquivo por método HTTP (ex.: `GET /api/v1/status` → `tests/api/v1/status/get.test.js`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
