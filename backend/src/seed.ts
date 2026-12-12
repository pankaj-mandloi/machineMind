import { PrismaClient, Role } from "./generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Purana data clear karo
  await prisma.user.deleteMany();
  await prisma.machine.deleteMany();
  await prisma.customer.deleteMany();

  const customer = await prisma.customer.create({
    data: { name: "Acme Corp" },
  });

  const passwordHash = await bcrypt.hash("password123", 10);

  const user = await prisma.user.create({
    data: {
      email: "customer@test.com",
      passwordHash,
      role: Role.CUSTOMER,
      customerId: customer.id, // User ab Acme Corp ka hai
    },
  });

    await prisma.user.create({
    data: {
      email: "engineer@test.com",
      passwordHash,
      role: Role.ENGINEER,
      // Engineer ka koi customerId nahi hota
    },
  });

  await prisma.machine.create({
    data: {
      name: "Compressor A1",
      model: "BR-200",
      status: "running",
      customerId: customer.id,
    },
  });

  console.log("Test user ready:", user.email);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });