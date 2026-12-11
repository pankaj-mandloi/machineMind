import { Request, Response } from "express";
import { AuthService } from "../services/auth.service.js";
import { registerSchema, loginSchema } from "../validators/auth.validator.js";

const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const parsed = registerSchema.parse(req.body);
      const user = await authService.register(parsed);
      res.status(201).json({ message: "User registered successfully", user });
    } catch (error: any) {
      res.status(400).json({ error: error.errors || error.message });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const parsed = loginSchema.parse(req.body);
      const result = await authService.login(parsed);
      res.status(200).json(result);
    } catch (error: any) {
      res.status(401).json({ error: error.errors || error.message });
    }
  }
}