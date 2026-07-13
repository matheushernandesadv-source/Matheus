# Painel de Gestão da Transportadora

Sistema web para transportadoras que prestam serviço de frete para outras
transportadoras. Permite registrar as rotas diárias, motoristas, clientes
(as transportadoras contratantes) e acompanhar o financeiro (receitas de
frete, despesas e saldo).

## Funcionalidades

- **Login**: cada pessoa da equipe entra com seu próprio e-mail e senha.
- **Dashboard**: resumo do mês (receitas, despesas, lucro), rotas do dia e
  atalhos rápidos.
- **Rotas**: cadastro das rotas diárias com origem, destino, cliente,
  motorista, veículo, valor do frete e despesas.
- **Motoristas**: cadastro da equipe de motoristas (CNH, telefone, status).
- **Clientes**: cadastro das transportadoras que contratam os serviços.
- **Financeiro**: lançamentos avulsos de receita/despesa e visão
  consolidada com o resultado das rotas.
- **Usuários**: cadastro de novas contas de acesso (feito de dentro do
  próprio app, por quem já está logado).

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
npm run db:seed                                            # opcional: popula com dados de exemplo
npm run create-user -- "voce@exemplo.com" "senha123" "Seu Nome"  # cria o primeiro login
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) e entre com o e-mail/senha
criados acima. Depois de logado, novas contas podem ser criadas direto pela
tela **Usuários** do app.

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` / `npm run start` — build (aplica migrações pendentes) e
  execução em produção
- `npm run lint` — checagem de lint
- `npm run db:seed` — popula o banco com dados de exemplo
- `npm run create-user -- "email" "senha" "Nome"` — cria (ou redefine a senha
  de) uma conta de acesso

## Deploy na Vercel

1. Crie um banco Postgres gratuito — pela própria Vercel (aba **Storage** →
   **Create Database** → **Postgres**, que usa Neon por baixo) ou direto em
   [neon.tech](https://neon.tech).
2. Importe este repositório na Vercel (New Project → selecione o repositório
   → escolha a branch).
3. Em **Settings → Environment Variables**, confirme que existe `DATABASE_URL`
   com a connection string do banco, cole **apenas** o valor (começando com
   `postgresql://`), sem o prefixo `DATABASE_URL=` nem aspas, marcada para os
   ambientes Production e Preview.
4. Faça o deploy. O build roda `prisma migrate deploy` automaticamente antes
   do `next build`, então as tabelas são criadas no primeiro deploy.
5. Crie o primeiro login rodando localmente, apontando para o banco de
   produção:
   ```bash
   DATABASE_URL="<sua-connection-string-de-produção>" npm run create-user -- "voce@exemplo.com" "senha123" "Seu Nome"
   ```
6. (Opcional) Para popular com dados de exemplo, rode da mesma forma
   `DATABASE_URL="<sua-connection-string>" npm run db:seed`.
