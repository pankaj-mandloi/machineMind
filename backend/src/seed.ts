import { PrismaClient } from "./generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const customer = await prisma.customer.create({
    data: { name: "Acme Corp" },
  });
  const machine = await prisma.machine.create({
    data: { 
      name: "Compressor A1", 
      model: "BR-200", 
      status: "running", 
      customerId: customer.id 
    },
  });
  console.log("Seeded:", customer.name, machine.name);
}

main()
  .catch((e) => { 
    console.error(e); 
    process.exit(1); 
  })
  .finally(async () => { 
    await prisma.$disconnect(); 
  });