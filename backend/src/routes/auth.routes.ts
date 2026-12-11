import { Router } from "express";
import { AuthController } from "../controllers/auth.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
const router = Router();
const authController = new AuthController();

router.post("/register", authController.register);
router.post("/login", authController.login);

// Ye naya protected route hai
router.get("/me", requireAuth, (req, res) => {
  res.json({ message: "You are authenticated", user: (req as any).user });
});

export { router as authRoutes };