import Link from "next/link";
import { prisma } from "@/lib/prisma";
import RotaForm from "../RotaForm";

export const dynamic = "force-dynamic";

export default async function NovaRotaPage() {
  const [clientes, motoristas] = await Promise.all([
    prisma.cliente.findMany({ orderBy: { nome: "asc" } }),
    prisma.motorista.findMany({ orderBy: { nome: "asc" } }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Nova rota</h1>
        <p className="text-slate-500 mt-1">Cadastre a rota do dia</p>
      </div>
      {clientes.length === 0 || motoristas.length === 0 ? (
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-5 py-4 text-sm text-amber-800">
          Antes de cadastrar uma rota, cadastre pelo menos{" "}
          {clientes.length === 0 && (
            <Link href="/clientes/novo" className="font-medium underline">
              um cliente
            </Link>
          )}
          {clientes.length === 0 && motoristas.length === 0 && " e "}
          {motoristas.length === 0 && (
            <Link href="/motoristas/novo" className="font-medium underline">
              um motorista
            </Link>
          )}
          .
        </div>
      ) : (
        <RotaForm clientes={clientes} motoristas={motoristas} />
      )}
    </div>
  );
}
