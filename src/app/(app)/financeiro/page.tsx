import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteLancamento } from "@/app/actions";
import { formatCurrency, formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function FinanceiroPage() {
  const [lancamentos, rotas] = await Promise.all([
    prisma.lancamentoFinanceiro.findMany({
      orderBy: { data: "desc" },
      include: { rota: true },
    }),
    prisma.rota.findMany(),
  ]);

  const receitaRotas = rotas.reduce((acc, r) => acc + r.valorFrete, 0);
  const despesaRotas = rotas.reduce((acc, r) => acc + r.despesas, 0);
  const receitaLancamentos = lancamentos
    .filter((l) => l.tipo === "RECEITA")
    .reduce((acc, l) => acc + l.valor, 0);
  const despesaLancamentos = lancamentos
    .filter((l) => l.tipo === "DESPESA")
    .reduce((acc, l) => acc + l.valor, 0);

  const receitaTotal = receitaRotas + receitaLancamentos;
  const despesaTotal = despesaRotas + despesaLancamentos;
  const saldo = receitaTotal - despesaTotal;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Financeiro</h1>
          <p className="text-slate-500 mt-1">
            Visão geral de receitas e despesas (fretes das rotas + lançamentos avulsos)
          </p>
        </div>
        <Link href="/financeiro/novo" className="btn-primary">
          + Novo lançamento
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-slate-200 px-5 py-4">
          <p className="text-sm text-slate-500">Receitas totais</p>
          <p className="mt-1 text-2xl font-bold text-green-600">{formatCurrency(receitaTotal)}</p>
          <p className="text-xs text-slate-400 mt-1">
            Fretes: {formatCurrency(receitaRotas)} · Avulsas: {formatCurrency(receitaLancamentos)}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 px-5 py-4">
          <p className="text-sm text-slate-500">Despesas totais</p>
          <p className="mt-1 text-2xl font-bold text-red-600">{formatCurrency(despesaTotal)}</p>
          <p className="text-xs text-slate-400 mt-1">
            Rotas: {formatCurrency(despesaRotas)} · Avulsas: {formatCurrency(despesaLancamentos)}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 px-5 py-4">
          <p className="text-sm text-slate-500">Saldo</p>
          <p className={`mt-1 text-2xl font-bold ${saldo >= 0 ? "text-green-600" : "text-red-600"}`}>
            {formatCurrency(saldo)}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="font-semibold text-slate-900">Lançamentos</h2>
        </div>
        {lancamentos.length === 0 ? (
          <p className="px-5 py-10 text-center text-slate-500 text-sm">
            Nenhum lançamento avulso cadastrado. Receitas e despesas de rotas aparecem aqui
            automaticamente quando você registra uma nova rota.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-100">
                  <th className="px-5 py-3 font-medium">Data</th>
                  <th className="px-5 py-3 font-medium">Descrição</th>
                  <th className="px-5 py-3 font-medium">Categoria</th>
                  <th className="px-5 py-3 font-medium">Tipo</th>
                  <th className="px-5 py-3 font-medium">Valor</th>
                  <th className="px-5 py-3 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {lancamentos.map((l) => (
                  <tr key={l.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                    <td className="px-5 py-3 whitespace-nowrap">{formatDate(l.data)}</td>
                    <td className="px-5 py-3">
                      {l.descricao}
                      {l.rota && (
                        <span className="block text-xs text-slate-400">
                          Vinculado à rota: {l.rota.origem} → {l.rota.destino}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3">{l.categoria ?? "-"}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                          l.tipo === "RECEITA"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {l.tipo === "RECEITA" ? "Receita" : "Despesa"}
                      </span>
                    </td>
                    <td
                      className={`px-5 py-3 font-medium ${
                        l.tipo === "RECEITA" ? "text-green-700" : "text-red-700"
                      }`}
                    >
                      {formatCurrency(l.valor)}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-2">
                        {!l.rotaId && (
                          <>
                            <Link href={`/financeiro/${l.id}`} className="btn-link">
                              Editar
                            </Link>
                            <form action={deleteLancamento}>
                              <input type="hidden" name="id" value={l.id} />
                              <button type="submit" className="btn-danger">
                                Excluir
                              </button>
                            </form>
                          </>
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
