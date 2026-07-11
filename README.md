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

Next.js (App Router) + TypeScript + Tailwind CSS + Prisma + SQLite.

## Como rodar localmente

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run db:seed   # opcional: popula com dados de exemplo
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` / `npm run start` — build e execução em produção
- `npm run lint` — checagem de lint
- `npm run db:seed` — popula o banco com dados de exemplo
