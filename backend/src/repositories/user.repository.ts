import { prisma } from "../lib/prisma.js";
import { Role } from "../generated/prisma/client.js";

export class UserRepository {
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async createUser(data: {
    email: string;
    passwordHash: string;
    role?: Role;
    customerId?: string;
  }) {
    return prisma.user.create({
      data,
    });
  }
}