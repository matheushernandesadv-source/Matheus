import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import LancamentoForm from "../LancamentoForm";

export default async function EditarLancamentoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lancamento = await prisma.lancamentoFinanceiro.findUnique({ where: { id } });

  if (!lancamento) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Editar lançamento</h1>
        <p className="text-slate-500 mt-1">{lancamento.descricao}</p>
      </div>
      <LancamentoForm lancamento={lancamento} />
    </div>
  );
}
