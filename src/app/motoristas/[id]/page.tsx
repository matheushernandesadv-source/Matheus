import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import MotoristaForm from "../MotoristaForm";

export default async function EditarMotoristaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const motorista = await prisma.motorista.findUnique({ where: { id } });

  if (!motorista) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Editar motorista</h1>
        <p className="text-slate-500 mt-1">{motorista.nome}</p>
      </div>
      <MotoristaForm motorista={motorista} />
    </div>
  );
}
