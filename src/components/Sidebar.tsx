"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/auth-actions";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/rotas", label: "Rotas" },
  { href: "/motoristas", label: "Motoristas" },
  { href: "/clientes", label: "Clientes" },
  { href: "/financeiro", label: "Financeiro" },
  { href: "/usuarios", label: "Usuários" },
];

function useIsActive() {
  const pathname = usePathname();
  return (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
}

export function Sidebar({ userName }: { userName: string }) {
  const isActive = useIsActive();

  return (
    <aside className="hidden sm:flex w-56 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="px-5 py-5 border-b border-slate-200">
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
          Transportadora
        </p>
        <p className="text-lg font-bold text-slate-900">Painel de Gestão</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              isActive(link.href)
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-slate-200 px-5 py-4 space-y-2">
        <p className="text-sm text-slate-600 truncate" title={userName}>
          {userName}
        </p>
        <form action={logout}>
          <button type="submit" className="text-sm font-medium text-slate-500 hover:text-slate-900">
            Sair
          </button>
        </form>
      </div>
    </aside>
  );
}

export function MobileNav({ userName }: { userName: string }) {
  const isActive = useIsActive();

  return (
    <nav className="sm:hidden sticky top-0 z-10 flex items-center gap-1 overflow-x-auto border-b border-slate-200 bg-white px-2 py-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ${
            isActive(link.href) ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          {link.label}
        </Link>
      ))}
      <form action={logout} className="ml-auto shrink-0">
        <button
          type="submit"
          className="whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium text-slate-500 hover:bg-slate-100"
          title={userName}
        >
          Sair
        </button>
      </form>
    </nav>
  );
}
