# Painel de Gestão da Transportadora

Sistema web para transportadoras que prestam serviço de frete para outras
transportadoras. Permite registrar as rotas diárias, motoristas, clientes
(as transportadoras contratantes) e acompanhar o financeiro (receitas de
frete, despesas e saldo).

## Funcionalidades

- **Dashboard**: resumo do mês (receitas, despesas, lucro), rotas do dia e
  atalhos rápidos.
- **Rotas**: cadastro das rotas diárias com origem, destino, cliente,
  motorista, veículo, valor do frete e despesas.
- **Motoristas**: cadastro da equipe de motoristas (CNH, telefone, status).
- **Clientes**: cadastro das transportadoras que contratam os serviços.
- **Financeiro**: lançamentos avulsos de receita/despesa e visão
  consolidada com o resultado das rotas.

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS + Prisma + PostgreSQL.

## Como rodar localmente

Você precisa de um banco PostgreSQL (local ou um gratuito na nuvem, como o
[Neon](https://neon.tech)).

```bash
npm install
cp .env.example .env
# edite .env e coloque sua DATABASE_URL do Postgres
npx prisma migrate deploy
npm run db:seed   # opcional: popula com dados de exemplo
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` / `npm run start` — build (aplica migrações pendentes) e
  execução em produção
- `npm run lint` — checagem de lint
- `npm run db:seed` — popula o banco com dados de exemplo

## Deploy na Vercel

1. Crie um banco Postgres gratuito — pela própria Vercel (aba **Storage** →
   **Create Database** → **Postgres**, que usa Neon por baixo) ou direto em
   [neon.tech](https://neon.tech).
2. Importe este repositório na Vercel (New Project → selecione o repositório
   → escolha a branch).
3. Em **Settings → Environment Variables**, adicione `DATABASE_URL` com a
   connection string do banco (se você usou a integração de Storage da
   própria Vercel, essa variável já é criada automaticamente).
4. Faça o deploy. O build roda `prisma migrate deploy` automaticamente antes
   do `next build`, então as tabelas são criadas no primeiro deploy.
5. (Opcional) Para popular com dados de exemplo, rode localmente
   `DATABASE_URL="<sua-connection-string>" npm run db:seed` apontando para o
   banco de produção.
