import { Router } from "express";
import {
  signup,
  login,
  googleLogin,
  googleMobileStart,
  googleMobileCallback,
  getProfile,
  updateProfile,
  deleteAccount,
} from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

// Public routes
router.post("/signup", signup);
router.post("/login", login);
router.post("/google", googleLogin);
router.get("/google/mobile", googleMobileStart);
router.get("/google/callback", googleMobileCallback);

// Protected routes
router.get("/profile", authenticate, getProfile);
router.put("/profile", authenticate, updateProfile);
router.delete("/account", authenticate, deleteAccount);

export default router;
