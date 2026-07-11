import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function daysAgo(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(0, 0, 0, 0);
  return d;
}

async function main() {
  await prisma.lancamentoFinanceiro.deleteMany();
  await prisma.rota.deleteMany();
  await prisma.motorista.deleteMany();
  await prisma.cliente.deleteMany();

  const [clienteA, clienteB, clienteC] = await Promise.all([
    prisma.cliente.create({
      data: {
        nome: "Transportes Rápido Norte",
        cnpj: "12.345.678/0001-90",
        contato: "Marcos Lima",
        telefone: "(11) 98888-1111",
        email: "marcos@rapidonorte.com.br",
      },
    }),
    prisma.cliente.create({
      data: {
        nome: "LogExpress Cargas",
        cnpj: "98.765.432/0001-10",
        contato: "Fernanda Souza",
        telefone: "(21) 97777-2222",
        email: "fernanda@logexpress.com.br",
      },
    }),
    prisma.cliente.create({
      data: {
        nome: "Rota Sul Transportes",
        cnpj: "45.678.912/0001-33",
        contato: "Paulo Ricardo",
        telefone: "(51) 96666-3333",
        email: "paulo@rotasul.com.br",
      },
    }),
  ]);

  const [motoristaA, motoristaB] = await Promise.all([
    prisma.motorista.create({
      data: { nome: "João Carlos Silva", cnh: "12345678900", telefone: "(11) 91111-0001", status: "ATIVO" },
    }),
    prisma.motorista.create({
      data: { nome: "Ricardo Alves", cnh: "23456789011", telefone: "(11) 91111-0002", status: "ATIVO" },
    }),
    prisma.motorista.create({
      data: { nome: "Antônio Pereira", cnh: "34567890122", telefone: "(11) 91111-0003", status: "INATIVO" },
    }),
  ]);

  const rota1 = await prisma.rota.create({
    data: {
      data: daysAgo(0),
      origem: "São Paulo/SP",
      destino: "Rio de Janeiro/RJ",
      clienteId: clienteA.id,
      motoristaId: motoristaA.id,
      placaVeiculo: "ABC1D23",
      valorFrete: 4200,
      despesas: 1350,
      status: "EM_ANDAMENTO",
    },
  });

  const rota2 = await prisma.rota.create({
    data: {
      data: daysAgo(1),
      origem: "Campinas/SP",
      destino: "Belo Horizonte/MG",
      clienteId: clienteB.id,
      motoristaId: motoristaB.id,
      placaVeiculo: "XYZ9E88",
      valorFrete: 3800,
      despesas: 1100,
      status: "CONCLUIDA",
    },
  });

  const rota3 = await prisma.rota.create({
    data: {
      data: daysAgo(2),
      origem: "Curitiba/PR",
      destino: "Porto Alegre/RS",
      clienteId: clienteC.id,
      motoristaId: motoristaA.id,
      placaVeiculo: "ABC1D23",
      valorFrete: 5100,
      despesas: 1600,
      status: "CONCLUIDA",
    },
  });

  await prisma.rota.create({
    data: {
      data: daysAgo(-1),
      origem: "São Paulo/SP",
      destino: "Curitiba/PR",
      clienteId: clienteA.id,
      motoristaId: motoristaB.id,
      placaVeiculo: "XYZ9E88",
      valorFrete: 2900,
      despesas: 800,
      status: "PENDENTE",
    },
  });

  await prisma.lancamentoFinanceiro.createMany({
    data: [
      {
        tipo: "RECEITA",
        descricao: "Frete - Rota São Paulo/RJ",
        categoria: "Frete",
        valor: rota1.valorFrete,
        data: rota1.data,
        rotaId: rota1.id,
      },
      {
        tipo: "DESPESA",
        descricao: "Combustível e pedágio - Rota São Paulo/RJ",
        categoria: "Combustível",
        valor: rota1.despesas,
        data: rota1.data,
        rotaId: rota1.id,
      },
      {
        tipo: "RECEITA",
        descricao: "Frete - Rota Campinas/BH",
        categoria: "Frete",
        valor: rota2.valorFrete,
        data: rota2.data,
        rotaId: rota2.id,
      },
      {
        tipo: "DESPESA",
        descricao: "Combustível e pedágio - Rota Campinas/BH",
        categoria: "Combustível",
        valor: rota2.despesas,
        data: rota2.data,
        rotaId: rota2.id,
      },
      {
        tipo: "RECEITA",
        descricao: "Frete - Rota Curitiba/POA",
        categoria: "Frete",
        valor: rota3.valorFrete,
        data: rota3.data,
        rotaId: rota3.id,
      },
      {
        tipo: "DESPESA",
        descricao: "Combustível e pedágio - Rota Curitiba/POA",
        categoria: "Combustível",
        valor: rota3.despesas,
        data: rota3.data,
        rotaId: rota3.id,
      },
      {
        tipo: "DESPESA",
        descricao: "Manutenção preventiva - frota",
        categoria: "Manutenção",
        valor: 950,
        data: daysAgo(3),
      },
      {
        tipo: "DESPESA",
        descricao: "Seguro da frota (mensalidade)",
        categoria: "Seguro",
        valor: 1200,
        data: daysAgo(5),
      },
    ],
  });

  console.log("Seed concluído com sucesso.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
