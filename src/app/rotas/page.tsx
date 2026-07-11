import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteRota } from "@/app/actions";
import { formatCurrency, formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

const STATUS_LABELS: Record<string, string> = {
  PENDENTE: "Pendente",
  EM_ANDAMENTO: "Em andamento",
  CONCLUIDA: "Concluída",
  CANCELADA: "Cancelada",
};

const STATUS_COLORS: Record<string, string> = {
  PENDENTE: "bg-amber-100 text-amber-800",
  EM_ANDAMENTO: "bg-blue-100 text-blue-800",
  CONCLUIDA: "bg-green-100 text-green-800",
  CANCELADA: "bg-red-100 text-red-800",
};

export default async function RotasPage() {
  const rotas = await prisma.rota.findMany({
    include: { cliente: true, motorista: true },
    orderBy: { data: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rotas</h1>
          <p className="text-slate-500 mt-1">Rotas diárias realizadas para seus clientes</p>
        </div>
        <Link href="/rotas/novo" className="btn-primary">
          + Nova rota
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        {rotas.length === 0 ? (
          <p className="px-5 py-10 text-center text-slate-500 text-sm">
            Nenhuma rota cadastrada ainda. Clique em &quot;Nova rota&quot; para começar.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-100">
                  <th className="px-5 py-3 font-medium">Data</th>
                  <th className="px-5 py-3 font-medium">Trajeto</th>
                  <th className="px-5 py-3 font-medium">Cliente</th>
                  <th className="px-5 py-3 font-medium">Motorista</th>
                  <th className="px-5 py-3 font-medium">Frete</th>
                  <th className="px-5 py-3 font-medium">Despesas</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {rotas.map((rota) => (
                  <tr key={rota.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                    <td className="px-5 py-3 whitespace-nowrap">{formatDate(rota.data)}</td>
                    <td className="px-5 py-3">
                      {rota.origem} → {rota.destino}
                    </td>
                    <td className="px-5 py-3">{rota.cliente.nome}</td>
                    <td className="px-5 py-3">{rota.motorista.nome}</td>
                    <td className="px-5 py-3 text-green-700">{formatCurrency(rota.valorFrete)}</td>
                    <td className="px-5 py-3 text-red-700">{formatCurrency(rota.despesas)}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_COLORS[rota.status]}`}
                      >
                        {STATUS_LABELS[rota.status]}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-2">
                        <Link href={`/rotas/${rota.id}`} className="btn-link">
                          Editar
                        </Link>
                        <form action={deleteRota}>
                          <input type="hidden" name="id" value={rota.id} />
                          <button type="submit" className="btn-danger">
                            Excluir
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
