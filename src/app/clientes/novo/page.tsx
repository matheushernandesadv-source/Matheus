import ClienteForm from "../ClienteForm";

export default function NovoClientePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Novo cliente</h1>
        <p className="text-slate-500 mt-1">Cadastre uma transportadora contratante</p>
      </div>
      <ClienteForm />
    </div>
  );
}
