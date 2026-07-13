import Link from "next/link";
import { saveMotorista } from "@/app/actions";
import type { Motorista } from "@prisma/client";

export default function MotoristaForm({ motorista }: { motorista?: Motorista }) {
  return (
    <form
      action={saveMotorista}
      className="bg-white rounded-lg border border-slate-200 p-6 space-y-5"
    >
      {motorista && <input type="hidden" name="id" value={motorista.id} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Nome completo">
          <input
            type="text"
            name="nome"
            required
            defaultValue={motorista?.nome}
            className="input"
          />
        </Field>

        <Field label="Status">
          <select name="status" defaultValue={motorista?.status ?? "ATIVO"} className="input">
            <option value="ATIVO">Ativo</option>
            <option value="INATIVO">Inativo</option>
          </select>
        </Field>

        <Field label="CNH (opcional)">
          <input type="text" name="cnh" defaultValue={motorista?.cnh ?? ""} className="input" />
        </Field>

        <Field label="CPF (opcional)">
          <input type="text" name="cpf" defaultValue={motorista?.cpf ?? ""} className="input" />
        </Field>

        <Field label="Telefone (opcional)">
          <input
            type="text"
            name="telefone"
            placeholder="(00) 00000-0000"
            defaultValue={motorista?.telefone ?? ""}
            className="input"
          />
        </Field>
      </div>

      <div className="flex gap-3">
        <button type="submit" className="btn-primary">
          {motorista ? "Salvar alterações" : "Cadastrar motorista"}
        </button>
        <Link href="/motoristas" className="btn-secondary">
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
