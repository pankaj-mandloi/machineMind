import { prisma } from "../lib/prisma.js";

export class MachineRepository {
  // DB level permission: Customer sirf apni machines dekhega
  async getMachines(userRole: string, customerId?: string) {
    if (userRole === "CUSTOMER") {

        if(!customerId) return [];
        
      return prisma.machine.findMany({
        where: { customerId: customerId }, // Filter right inside DB
      });
    }
    // Engineer ya Admin saari machines dekh sakte hain
    return prisma.machine.findMany();
  }
}