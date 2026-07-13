import LancamentoForm from "../LancamentoForm";

export default function NovoLancamentoPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Novo lançamento</h1>
        <p className="text-slate-500 mt-1">Registre uma receita ou despesa avulsa</p>
      </div>
      <LancamentoForm />
    </div>
  );
}
