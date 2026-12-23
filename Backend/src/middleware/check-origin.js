import { frontendOrigin } from "../config/env.js";

export function checkOrigin(req, res, next) {
  if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS") {
    return next();
  }

  if (req.get("origin") !== frontendOrigin) {
    return res.status(403).json({ error: "Request origin is not allowed." });
  }

  next();
}
