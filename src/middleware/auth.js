export function extractToken(req, res, next) {
  const header = req.get("Authorization") || "";
  const [, bearer] = header.split(" ");
  const cookies = Object.fromEntries((req.get("Cookie") || "").split(";").filter(Boolean).map((part) => { const i = part.indexOf("="); return [part.slice(0, i).trim(), decodeURIComponent(part.slice(i + 1).trim())]; }));
  const token = bearer || cookies.clientToken;
  if (!token) return res.status(401).json({ success: false, message: "Authentication token is required." });
  req.divinePayAuth = { token, cookie: cookies.clientToken ? `clientToken=${encodeURIComponent(cookies.clientToken)}` : `clientToken=${encodeURIComponent(token)}` };
  next();
}
