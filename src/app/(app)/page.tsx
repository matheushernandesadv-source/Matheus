import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/format";
import Link from "next/link";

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

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function startOfNextMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 1);
}
function startOfToday(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
function startOfTomorrow(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
}

export default async function DashboardPage() {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = startOfNextMonth(now);
  const todayStart = startOfToday(now);
  const todayEnd = startOfTomorrow(now);

  const [rotasMes, rotasHoje, motoristasAtivos, lancamentosMes, totalMotoristas, totalClientes] =
    await Promise.all([
      prisma.rota.findMany({ where: { data: { gte: monthStart, lt: monthEnd } } }),
      prisma.rota.findMany({
        where: { data: { gte: todayStart, lt: todayEnd } },
        include: { cliente: true, motorista: true },
        orderBy: { data: "asc" },
      }),
      prisma.motorista.count({ where: { status: "ATIVO" } }),
      prisma.lancamentoFinanceiro.findMany({ where: { data: { gte: monthStart, lt: monthEnd } } }),
      prisma.motorista.count(),
      prisma.cliente.count(),
    ]);

  const receitaRotas = rotasMes.reduce((acc, r) => acc + r.valorFrete, 0);
  const despesaRotas = rotasMes.reduce((acc, r) => acc + r.despesas, 0);
  const receitaLancamentos = lancamentosMes
    .filter((l) => l.tipo === "RECEITA")
    .reduce((acc, l) => acc + l.valor, 0);
  const despesaLancamentos = lancamentosMes
    .filter((l) => l.tipo === "DESPESA")
    .reduce((acc, l) => acc + l.valor, 0);

  const receitaTotal = receitaRotas + receitaLancamentos;
  const despesaTotal = despesaRotas + despesaLancamentos;
  const lucro = receitaTotal - despesaTotal;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">
          Resumo do mês de {now.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Receitas do mês" value={formatCurrency(receitaTotal)} accent="text-green-600" />
        <StatCard label="Despesas do mês" value={formatCurrency(despesaTotal)} accent="text-red-600" />
        <StatCard
          label="Lucro do mês"
          value={formatCurrency(lucro)}
          accent={lucro >= 0 ? "text-green-600" : "text-red-600"}
        />
        <StatCard label="Motoristas ativos" value={`${motoristasAtivos} / ${totalMotoristas}`} accent="text-blue-600" />
      </div>

      <div className="bg-white rounded-lg border border-slate-200">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <h2 className="font-semibold text-slate-900">Rotas de hoje</h2>
          <Link href="/rotas" className="text-sm font-medium text-blue-600 hover:text-blue-700">
            Ver todas as rotas →
          </Link>
        </div>
        {rotasHoje.length === 0 ? (
          <p className="px-5 py-8 text-center text-slate-500 text-sm">
            Nenhuma rota cadastrada para hoje.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-100">
                  <th className="px-5 py-2 font-medium">Trajeto</th>
                  <th className="px-5 py-2 font-medium">Cliente</th>
                  <th className="px-5 py-2 font-medium">Motorista</th>
                  <th className="px-5 py-2 font-medium">Valor</th>
                  <th className="px-5 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {rotasHoje.map((rota) => (
                  <tr key={rota.id} className="border-b border-slate-50 last:border-0">
                    <td className="px-5 py-3">
                      {rota.origem} → {rota.destino}
                    </td>
                    <td className="px-5 py-3">{rota.cliente.nome}</td>
                    <td className="px-5 py-3">{rota.motorista.nome}</td>
                    <td className="px-5 py-3">{formatCurrency(rota.valorFrete)}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_COLORS[rota.status]}`}
                      >
                        {STATUS_LABELS[rota.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <QuickLink href="/rotas/novo" title="Nova rota" description="Cadastrar a rota de hoje" />
        <QuickLink href="/motoristas/novo" title="Novo motorista" description="Adicionar motorista à equipe" />
        <QuickLink
          href="/clientes/novo"
          title="Novo cliente"
          description={`${totalClientes} transportadoras cadastradas`}
        />
      </div>
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 px-5 py-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${accent}`}>{value}</p>
    </div>
  );
}

function QuickLink({ href, title, description }: { href: string; title: string; description: string }) {
  return (
    <Link
      href={href}
      className="block bg-white rounded-lg border border-slate-200 px-5 py-4 hover:border-blue-400 hover:shadow-sm transition"
    >
      <p className="font-semibold text-slate-900">{title}</p>
      <p className="text-sm text-slate-500 mt-1">{description}</p>
    </Link>
  );
}
