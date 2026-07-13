"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession, verifyPassword, hashPassword, getSession } from "@/lib/auth";

export async function login(formData: FormData) {
  const email = (formData.get("email") as string | null)?.trim().toLowerCase() ?? "";
  const senha = (formData.get("senha") as string | null) ?? "";

  const user = email ? await prisma.user.findUnique({ where: { email } }) : null;

  if (!user || !(await verifyPassword(senha, user.passwordHash))) {
    redirect("/login?error=1");
  }

  await createSession(user.id);
  redirect("/");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}

export async function saveUsuario(formData: FormData) {
  const session = await getSession();
  if (!session) redirect("/login");

  const nome = (formData.get("nome") as string | null)?.trim() ?? "";
  const email = (formData.get("email") as string | null)?.trim().toLowerCase() ?? "";
  const senha = (formData.get("senha") as string | null) ?? "";

  if (!nome || !email || senha.length < 6) {
    redirect("/usuarios?error=1");
  }

  try {
    await prisma.user.create({
      data: { nome, email, passwordHash: await hashPassword(senha) },
    });
  } catch {
    redirect("/usuarios?error=email");
  }

  redirect("/usuarios");
}
