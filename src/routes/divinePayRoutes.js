import { Router } from "express";
import { extractToken } from "../middleware/auth.js";
import * as controller from "../controllers/divinePayController.js";
const router = Router(); router.use(extractToken);
router.get("/dashboard", controller.dashboard); router.get("/api-credentials", controller.credentials); router.get("/profile", controller.profile); router.get("/bank/history", controller.bankHistory); router.get("/wallet", controller.wallet); router.get("/payout-wallet", controller.payoutWallet); router.get("/settlements", controller.settlements); router.get("/payin/history", controller.payinHistory); router.get("/payout/history", controller.payoutHistory);
export default router;
