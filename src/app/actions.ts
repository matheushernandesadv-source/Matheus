"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function str(formData: FormData, key: string): string {
  return (formData.get(key) as string | null)?.trim() ?? "";
}

function optionalStr(formData: FormData, key: string): string | null {
  const v = str(formData, key);
  return v.length > 0 ? v : null;
}

function num(formData: FormData, key: string): number {
  const v = formData.get(key) as string | null;
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

// ---------- Cliente ----------

export async function saveCliente(formData: FormData) {
  const id = optionalStr(formData, "id");
  const data = {
    nome: str(formData, "nome"),
    cnpj: optionalStr(formData, "cnpj"),
    contato: optionalStr(formData, "contato"),
    telefone: optionalStr(formData, "telefone"),
    email: optionalStr(formData, "email"),
  };

  if (id) {
    await prisma.cliente.update({ where: { id }, data });
  } else {
    await prisma.cliente.create({ data });
  }

  revalidatePath("/clientes");
  redirect("/clientes");
}

export async function deleteCliente(formData: FormData) {
  const id = str(formData, "id");
  await prisma.cliente.delete({ where: { id } });
  revalidatePath("/clientes");
}

// ---------- Motorista ----------

export async function saveMotorista(formData: FormData) {
  const id = optionalStr(formData, "id");
  const data = {
    nome: str(formData, "nome"),
    cpf: optionalStr(formData, "cpf"),
    cnh: optionalStr(formData, "cnh"),
    telefone: optionalStr(formData, "telefone"),
    status: str(formData, "status") === "INATIVO" ? ("INATIVO" as const) : ("ATIVO" as const),
  };

  if (id) {
    await prisma.motorista.update({ where: { id }, data });
  } else {
    await prisma.motorista.create({ data });
  }

  revalidatePath("/motoristas");
  redirect("/motoristas");
}

export async function deleteMotorista(formData: FormData) {
  const id = str(formData, "id");
  await prisma.motorista.delete({ where: { id } });
  revalidatePath("/motoristas");
}

// ---------- Rota ----------

const STATUS_ROTA = ["PENDENTE", "EM_ANDAMENTO", "CONCLUIDA", "CANCELADA"] as const;

export async function saveRota(formData: FormData) {
  const id = optionalStr(formData, "id");
  const statusRaw = str(formData, "status");
  const status = (STATUS_ROTA as readonly string[]).includes(statusRaw)
    ? (statusRaw as (typeof STATUS_ROTA)[number])
    : "PENDENTE";

  const data = {
    data: new Date(str(formData, "data")),
    origem: str(formData, "origem"),
    destino: str(formData, "destino"),
    clienteId: str(formData, "clienteId"),
    motoristaId: str(formData, "motoristaId"),
    placaVeiculo: optionalStr(formData, "placaVeiculo"),
    valorFrete: num(formData, "valorFrete"),
    despesas: num(formData, "despesas"),
    status,
    observacoes: optionalStr(formData, "observacoes"),
  };

  if (id) {
    await prisma.rota.update({ where: { id }, data });
  } else {
    await prisma.rota.create({ data });
  }

  revalidatePath("/rotas");
  revalidatePath("/");
  redirect("/rotas");
}

export async function deleteRota(formData: FormData) {
  const id = str(formData, "id");
  await prisma.rota.delete({ where: { id } });
  revalidatePath("/rotas");
  revalidatePath("/");
}

// ---------- Lancamento Financeiro ----------

export async function saveLancamento(formData: FormData) {
  const id = optionalStr(formData, "id");
  const data = {
    tipo: str(formData, "tipo") === "DESPESA" ? ("DESPESA" as const) : ("RECEITA" as const),
    descricao: str(formData, "descricao"),
    categoria: optionalStr(formData, "categoria"),
    valor: num(formData, "valor"),
    data: new Date(str(formData, "data")),
  };

  if (id) {
    await prisma.lancamentoFinanceiro.update({ where: { id }, data });
  } else {
    await prisma.lancamentoFinanceiro.create({ data });
  }

  revalidatePath("/financeiro");
  revalidatePath("/");
  redirect("/financeiro");
}

export async function deleteLancamento(formData: FormData) {
  const id = str(formData, "id");
  await prisma.lancamentoFinanceiro.delete({ where: { id } });
  revalidatePath("/financeiro");
  revalidatePath("/");
}
