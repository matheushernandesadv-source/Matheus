import MotoristaForm from "../MotoristaForm";

export default function NovoMotoristaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Novo motorista</h1>
        <p className="text-slate-500 mt-1">Cadastre um motorista da equipe</p>
      </div>
      <MotoristaForm />
    </div>
  );
}
