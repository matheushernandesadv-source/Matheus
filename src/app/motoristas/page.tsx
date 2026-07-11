import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteMotorista } from "@/app/actions";

export const dynamic = "force-dynamic";

export default async function MotoristasPage() {
  const motoristas = await prisma.motorista.findMany({
    orderBy: { nome: "asc" },
    include: { _count: { select: { rotas: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Motoristas</h1>
          <p className="text-slate-500 mt-1">Equipe de motoristas da transportadora</p>
        </div>
        <Link href="/motoristas/novo" className="btn-primary">
          + Novo motorista
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        {motoristas.length === 0 ? (
          <p className="px-5 py-10 text-center text-slate-500 text-sm">
            Nenhum motorista cadastrado ainda.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-100">
                  <th className="px-5 py-3 font-medium">Nome</th>
                  <th className="px-5 py-3 font-medium">CNH</th>
                  <th className="px-5 py-3 font-medium">Telefone</th>
                  <th className="px-5 py-3 font-medium">Rotas</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {motoristas.map((m) => (
                  <tr key={m.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-900">{m.nome}</td>
                    <td className="px-5 py-3">{m.cnh ?? "-"}</td>
                    <td className="px-5 py-3">{m.telefone ?? "-"}</td>
                    <td className="px-5 py-3">{m._count.rotas}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                          m.status === "ATIVO"
                            ? "bg-green-100 text-green-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {m.status === "ATIVO" ? "Ativo" : "Inativo"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-2">
                        <Link href={`/motoristas/${m.id}`} className="btn-link">
                          Editar
                        </Link>
                        {m._count.rotas === 0 && (
                          <form action={deleteMotorista}>
                            <input type="hidden" name="id" value={m.id} />
                            <button type="submit" className="btn-danger">
                              Excluir
                            </button>
                          </form>
                        )}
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
