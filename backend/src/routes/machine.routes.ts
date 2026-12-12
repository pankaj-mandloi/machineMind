import { Router } from "express";
import { MachineController } from "../controllers/machine.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();
const machineController = new MachineController();

// requireAuth ensures user is logged in
router.get("/", requireAuth, machineController.getMyMachines);

export { router as machineRoutes };