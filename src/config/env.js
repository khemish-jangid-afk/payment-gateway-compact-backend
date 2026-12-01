import "dotenv/config";
export const env = { port: Number(process.env.PORT || 4000), baseUrl: (process.env.DIVINEPAY_BASE_URL || "https://divinepay.us.cc").replace(/\/$/, ""), frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:5173" };
