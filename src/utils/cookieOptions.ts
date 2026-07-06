import { env } from "../config/env.js";

export const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production", // HTTPS-only in production
  sameSite: (env.NODE_ENV === "production" ? "none" : "lax") as "none" | "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};