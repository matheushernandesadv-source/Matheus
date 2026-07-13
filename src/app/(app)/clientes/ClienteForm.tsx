import Link from "next/link";
import { saveCliente } from "@/app/actions";
import type { Cliente } from "@prisma/client";

export default function ClienteForm({ cliente }: { cliente?: Cliente }) {
  return (
    <form
      action={saveCliente}
      className="bg-white rounded-lg border border-slate-200 p-6 space-y-5"
    >
      {cliente && <input type="hidden" name="id" value={cliente.id} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Nome da transportadora">
          <input type="text" name="nome" required defaultValue={cliente?.nome} className="input" />
        </Field>

        <Field label="CNPJ (opcional)">
          <input type="text" name="cnpj" defaultValue={cliente?.cnpj ?? ""} className="input" />
        </Field>

        <Field label="Pessoa de contato (opcional)">
          <input type="text" name="contato" defaultValue={cliente?.contato ?? ""} className="input" />
        </Field>

        <Field label="Telefone (opcional)">
          <input
            type="text"
            name="telefone"
            placeholder="(00) 00000-0000"
            defaultValue={cliente?.telefone ?? ""}
            className="input"
          />
        </Field>

        <Field label="E-mail (opcional)">
          <input type="email" name="email" defaultValue={cliente?.email ?? ""} className="input" />
        </Field>
      </div>

      <div className="flex gap-3">
        <button type="submit" className="btn-primary">
          {cliente ? "Salvar alterações" : "Cadastrar cliente"}
        </button>
        <Link href="/clientes" className="btn-secondary">
          Cancelar
        </Link>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-slate-700 mb-1">{label}</span>
      {children}
    </label>
  );
}
