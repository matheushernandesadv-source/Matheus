import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { Sidebar, MobileNav } from "@/components/Sidebar";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="min-h-full flex">
      <Sidebar userName={session.user.nome} />
      <div className="flex-1 min-w-0 flex flex-col">
        <MobileNav userName={session.user.nome} />
        <main className="flex-1 min-w-0">
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
