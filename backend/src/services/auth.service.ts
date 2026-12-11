import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRepository } from "../repositories/user.repository.js";
import { Role } from "../generated/prisma/client.js";

const userRepository = new UserRepository();
const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

export class AuthService {
  async register(data: { email: string; password: string; role?: Role; customerId?: string }) {
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error("User already exists");
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await userRepository.createUser({
      email: data.email,
      passwordHash,
      role: data.role,
      customerId: data.customerId,
    });

    return { id: user.id, email: user.email, role: user.role };
  }

  async login(data: { email: string; password: string }) {
    const user = await userRepository.findByEmail(data.email);
    if (!user) throw new Error("Invalid credentials");

    const isValid = await bcrypt.compare(data.password, user.passwordHash);
    if (!isValid) throw new Error("Invalid credentials");

    const token = jwt.sign(
      { id: user.id, role: user.role, customerId: user.customerId },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    return { token, user: { id: user.id, email: user.email, role: user.role } };
  }
}