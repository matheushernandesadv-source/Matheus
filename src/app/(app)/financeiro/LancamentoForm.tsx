import Link from "next/link";
import { saveLancamento } from "@/app/actions";
import { toDateInputValue } from "@/lib/format";
import type { LancamentoFinanceiro } from "@prisma/client";

export default function LancamentoForm({ lancamento }: { lancamento?: LancamentoFinanceiro }) {
  return (
    <form
      action={saveLancamento}
      className="bg-white rounded-lg border border-slate-200 p-6 space-y-5"
    >
      {lancamento && <input type="hidden" name="id" value={lancamento.id} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Tipo">
          <select name="tipo" defaultValue={lancamento?.tipo ?? "RECEITA"} className="input">
            <option value="RECEITA">Receita</option>
            <option value="DESPESA">Despesa</option>
          </select>
        </Field>

        <Field label="Data">
          <input
            type="date"
            name="data"
            required
            defaultValue={lancamento ? toDateInputValue(lancamento.data) : toDateInputValue(new Date())}
            className="input"
          />
        </Field>

        <Field label="Descrição">
          <input
            type="text"
            name="descricao"
            required
            placeholder="Ex: Manutenção do caminhão"
            defaultValue={lancamento?.descricao}
            className="input"
          />
        </Field>

        <Field label="Categoria (opcional)">
          <input
            type="text"
            name="categoria"
            placeholder="Ex: Combustível, Salário, Seguro"
            defaultValue={lancamento?.categoria ?? ""}
            className="input"
          />
        </Field>

        <Field label="Valor (R$)">
          <input
            type="number"
            name="valor"
            step="0.01"
            min="0"
            required
            defaultValue={lancamento?.valor ?? 0}
            className="input"
          />
        </Field>
      </div>

      <div className="flex gap-3">
        <button type="submit" className="btn-primary">
          {lancamento ? "Salvar alterações" : "Cadastrar lançamento"}
        </button>
        <Link href="/financeiro" className="btn-secondary">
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
