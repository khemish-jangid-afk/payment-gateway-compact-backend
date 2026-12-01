import { divinePayRequest, payoutWalletRequest } from "../services/divinePayService.js";
const forward = (path) => async (req, res, next) => { try { const query = new URLSearchParams(req.query).toString(); const apiKey = req.get("X-API-Key") || req.get("x-api-key"); res.json(await divinePayRequest(`${path}${query ? `?${query}` : ""}`, req.divinePayAuth, apiKey ? { headers: { "X-API-Key": apiKey, "x-api-key": apiKey } } : {})); } catch (error) { next(error); } };
export const dashboard = forward("/api/client/dashboard");
export const credentials = forward("/api/client/api-credentials");
export const profile = forward("/api/client/profile");
export const bankHistory = forward("/api/client/bank/history");
export const wallet = forward("/api/client/wallet");
export async function payoutWallet(req, res, next) { try { const apiKey = req.get("X-API-Key") || req.get("x-api-key"); if (!apiKey) return res.status(400).json({ message: "X-API-Key is required" }); res.json(await payoutWalletRequest("/api/client/wallet", req.divinePayAuth, apiKey)); } catch (error) { next(error); } }
export const settlements = forward("/api/client/settlements");
export const payinHistory = forward("/api/payin/payments/history");
export const payoutHistory = forward("/api/payout/history");
