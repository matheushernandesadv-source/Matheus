import { prisma } from "@/lib/prisma";
import { saveUsuario } from "@/app/auth-actions";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function UsuariosPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [usuarios, { error }] = await Promise.all([
    prisma.user.findMany({ orderBy: { createdAt: "asc" } }),
    searchParams,
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Usuários</h1>
        <p className="text-slate-500 mt-1">
          Contas de acesso ao painel. Todo usuário cadastrado aqui pode ver e editar tudo.
        </p>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-5 max-w-lg">
        <h2 className="font-semibold text-slate-900">Novo usuário</h2>

        {error === "email" && (
          <p className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
            Já existe um usuário com esse e-mail.
          </p>
        )}
        {error === "1" && (
          <p className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
            Preencha nome, e-mail e uma senha com pelo menos 6 caracteres.
          </p>
        )}

        <form action={saveUsuario} className="space-y-4">
          <label className="block">
            <span className="block text-sm font-medium text-slate-700 mb-1">Nome</span>
            <input type="text" name="nome" required className="input" />
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-slate-700 mb-1">E-mail</span>
            <input type="email" name="email" required className="input" />
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-slate-700 mb-1">Senha</span>
            <input type="password" name="senha" required minLength={6} className="input" />
          </label>
          <button type="submit" className="btn-primary">
            Cadastrar usuário
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="font-semibold text-slate-900">Contas cadastradas</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-100">
                <th className="px-5 py-3 font-medium">Nome</th>
                <th className="px-5 py-3 font-medium">E-mail</th>
                <th className="px-5 py-3 font-medium">Criado em</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id} className="border-b border-slate-50 last:border-0">
                  <td className="px-5 py-3 font-medium text-slate-900">{u.nome}</td>
                  <td className="px-5 py-3">{u.email}</td>
                  <td className="px-5 py-3">{formatDate(u.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
