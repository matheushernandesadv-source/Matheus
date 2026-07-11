import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteCliente } from "@/app/actions";

export const dynamic = "force-dynamic";

export default async function ClientesPage() {
  const clientes = await prisma.cliente.findMany({
    orderBy: { nome: "asc" },
    include: { _count: { select: { rotas: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clientes</h1>
          <p className="text-slate-500 mt-1">
            Transportadoras que contratam seus serviços de frete
          </p>
        </div>
        <Link href="/clientes/novo" className="btn-primary">
          + Novo cliente
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        {clientes.length === 0 ? (
          <p className="px-5 py-10 text-center text-slate-500 text-sm">
            Nenhum cliente cadastrado ainda.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-100">
                  <th className="px-5 py-3 font-medium">Nome</th>
                  <th className="px-5 py-3 font-medium">CNPJ</th>
                  <th className="px-5 py-3 font-medium">Contato</th>
                  <th className="px-5 py-3 font-medium">Telefone</th>
                  <th className="px-5 py-3 font-medium">Rotas</th>
                  <th className="px-5 py-3 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((c) => (
                  <tr key={c.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-900">{c.nome}</td>
                    <td className="px-5 py-3">{c.cnpj ?? "-"}</td>
                    <td className="px-5 py-3">{c.contato ?? "-"}</td>
                    <td className="px-5 py-3">{c.telefone ?? "-"}</td>
                    <td className="px-5 py-3">{c._count.rotas}</td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-2">
                        <Link href={`/clientes/${c.id}`} className="btn-link">
                          Editar
                        </Link>
                        {c._count.rotas === 0 && (
                          <form action={deleteCliente}>
                            <input type="hidden" name="id" value={c.id} />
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
