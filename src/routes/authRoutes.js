import { Router } from "express";
import { login } from "../controllers/authController.js";
import { logout } from "../controllers/authController.js";
import { extractToken } from "../middleware/auth.js";
const router = Router(); router.post("/login", login); export default router;
router.post("/logout", extractToken, logout);
