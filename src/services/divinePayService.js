import { env } from "../config/env.js";

export async function divinePayRequest(path, auth, options = {}) {
  const response = await fetch(`${env.baseUrl}${path}`, { cache: "no-store", ...options, headers: { Accept: "application/json", ...(options.body ? { "Content-Type": "application/json" } : {}), Authorization: `Bearer ${auth.token}`, Cookie: auth.cookie, ...(options.headers || {}) } });
  const text = await response.text();
  let data; try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text }; }
  if (!response.ok) { const error = new Error(data.message || `DivinePay returned ${response.status}`); error.status = response.status; error.details = data; throw error; }
  return data;
}

export async function payoutWalletRequest(path, auth, apiKey) {
  const attempts = [
    { Accept: "application/json", Authorization: `Bearer ${auth.token}`, Cookie: auth.cookie, "X-API-Key": apiKey, "x-api-key": apiKey },
    { Accept: "application/json", Authorization: `Bearer ${auth.token}`, Cookie: auth.cookie },
    { Accept: "application/json", Authorization: `Bearer ${apiKey}`, Cookie: auth.cookie, "X-API-Key": apiKey, "x-api-key": apiKey },
    { Accept: "application/json", Authorization: `Bearer ${apiKey}`, Cookie: `clientToken=${encodeURIComponent(apiKey)}`, "X-API-Key": apiKey, "x-api-key": apiKey },
  ];
  let lastError;
  for (const headers of attempts) {
    const response = await fetch(`${env.baseUrl}${path}`, { headers });
    const text = await response.text();
    let data; try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text }; }
    if (!response.ok) { lastError = Object.assign(new Error(data.message || `DivinePay returned ${response.status}`), { status: response.status, details: data }); continue; }
    const wallet = data.wallet || data;
    const available = Number(wallet.availableBalance ?? wallet.available ?? wallet.availableFunds ?? wallet.balance ?? 0);
    const accounts = data.accounts || data.bankAccounts || wallet.accounts || [];
    if (available > 0 || accounts.length > 0) return data;
    lastError = Object.assign(new Error("DivinePay returned an empty wallet response"), { status: 502, details: data });
  }
  throw lastError || new Error("Unable to load DivinePay wallet");
}
