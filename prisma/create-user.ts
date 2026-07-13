import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const [, , email, senha, ...nomeParts] = process.argv;
  const nome = nomeParts.join(" ");

  if (!email || !senha || !nome) {
    console.error('Uso: npm run create-user -- "email@exemplo.com" "senha" "Nome Completo"');
    process.exit(1);
  }

  if (senha.length < 6) {
    console.error("A senha precisa ter pelo menos 6 caracteres.");
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(senha, 10);

  const user = await prisma.user.upsert({
    where: { email: email.toLowerCase() },
    update: { passwordHash, nome },
    create: { email: email.toLowerCase(), passwordHash, nome },
  });

  console.log(`Usuário pronto: ${user.nome} <${user.email}>`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
