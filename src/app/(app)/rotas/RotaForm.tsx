import Link from "next/link";
import { saveRota } from "@/app/actions";
import { toDateInputValue } from "@/lib/format";
import type { Cliente, Motorista, Rota } from "@prisma/client";

const STATUS_OPTIONS = [
  { value: "PENDENTE", label: "Pendente" },
  { value: "EM_ANDAMENTO", label: "Em andamento" },
  { value: "CONCLUIDA", label: "Concluída" },
  { value: "CANCELADA", label: "Cancelada" },
];

export default function RotaForm({
  clientes,
  motoristas,
  rota,
}: {
  clientes: Cliente[];
  motoristas: Motorista[];
  rota?: Rota;
}) {
  return (
    <form action={saveRota} className="bg-white rounded-lg border border-slate-200 p-6 space-y-5">
      {rota && <input type="hidden" name="id" value={rota.id} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Data da rota">
          <input
            type="date"
            name="data"
            required
            defaultValue={rota ? toDateInputValue(rota.data) : toDateInputValue(new Date())}
            className="input"
          />
        </Field>

        <Field label="Status">
          <select name="status" defaultValue={rota?.status ?? "PENDENTE"} className="input">
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Origem">
          <input
            type="text"
            name="origem"
            required
            placeholder="Ex: São Paulo/SP"
            defaultValue={rota?.origem}
            className="input"
          />
        </Field>

        <Field label="Destino">
          <input
            type="text"
            name="destino"
            required
            placeholder="Ex: Rio de Janeiro/RJ"
            defaultValue={rota?.destino}
            className="input"
          />
        </Field>

        <Field label="Cliente (transportadora contratante)">
          <select name="clienteId" required defaultValue={rota?.clienteId ?? ""} className="input">
            <option value="" disabled>
              Selecione um cliente
            </option>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Motorista">
          <select name="motoristaId" required defaultValue={rota?.motoristaId ?? ""} className="input">
            <option value="" disabled>
              Selecione um motorista
            </option>
            {motoristas.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nome}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Placa do veículo (opcional)">
          <input
            type="text"
            name="placaVeiculo"
            placeholder="Ex: ABC1D23"
            defaultValue={rota?.placaVeiculo ?? ""}
            className="input"
          />
        </Field>

        <Field label="Valor do frete (R$)">
          <input
            type="number"
            name="valorFrete"
            step="0.01"
            min="0"
            required
            defaultValue={rota?.valorFrete ?? 0}
            className="input"
          />
        </Field>

        <Field label="Despesas da rota (R$)">
          <input
            type="number"
            name="despesas"
            step="0.01"
            min="0"
            defaultValue={rota?.despesas ?? 0}
            className="input"
          />
        </Field>
      </div>

      <Field label="Observações (opcional)">
        <textarea
          name="observacoes"
          rows={3}
          defaultValue={rota?.observacoes ?? ""}
          className="input"
        />
      </Field>

      <div className="flex gap-3">
        <button type="submit" className="btn-primary">
          {rota ? "Salvar alterações" : "Cadastrar rota"}
        </button>
        <Link href="/rotas" className="btn-secondary">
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
