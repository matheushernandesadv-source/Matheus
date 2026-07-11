import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ClienteForm from "../ClienteForm";

export default async function EditarClientePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cliente = await prisma.cliente.findUnique({ where: { id } });

  if (!cliente) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Editar cliente</h1>
        <p className="text-slate-500 mt-1">{cliente.nome}</p>
      </div>
      <ClienteForm cliente={cliente} />
    </div>
  );
}
