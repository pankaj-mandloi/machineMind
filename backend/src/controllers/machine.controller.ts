import { Request, Response } from "express";
import { MachineRepository } from "../repositories/machine.repository.js";

const machineRepo = new MachineRepository();

export class MachineController {
  async getMyMachines(req: Request, res: Response) {
    try {
      const user = (req as any).user; // Middleware se aaya hai
      
      // Repository ko role aur customerId bhej rahe hain
      const machines = await machineRepo.getMachines(user.role, user.customerId);
      
      res.json({ machines });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}