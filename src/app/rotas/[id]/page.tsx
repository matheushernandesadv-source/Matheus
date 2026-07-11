import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import RotaForm from "../RotaForm";

export default async function EditarRotaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [rota, clientes, motoristas] = await Promise.all([
    prisma.rota.findUnique({ where: { id } }),
    prisma.cliente.findMany({ orderBy: { nome: "asc" } }),
    prisma.motorista.findMany({ orderBy: { nome: "asc" } }),
  ]);

  if (!rota) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Editar rota</h1>
        <p className="text-slate-500 mt-1">
          {rota.origem} → {rota.destino}
        </p>
      </div>
      <RotaForm clientes={clientes} motoristas={motoristas} rota={rota} />
    </div>
  );
}
