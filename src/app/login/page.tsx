import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { login } from "@/app/auth-actions";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/");

  const { error } = await searchParams;

  return (
    <div className="min-h-full flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            Transportadora
          </p>
          <h1 className="text-2xl font-bold text-slate-900">Painel de Gestão</h1>
        </div>

        <form action={login} className="bg-white rounded-lg border border-slate-200 p-6 space-y-5">
          {error && (
            <p className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
              E-mail ou senha inválidos.
            </p>
          )}

          <label className="block">
            <span className="block text-sm font-medium text-slate-700 mb-1">E-mail</span>
            <input type="email" name="email" required autoFocus className="input" />
          </label>

          <label className="block">
            <span className="block text-sm font-medium text-slate-700 mb-1">Senha</span>
            <input type="password" name="senha" required className="input" />
          </label>

          <button type="submit" className="btn-primary w-full">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
