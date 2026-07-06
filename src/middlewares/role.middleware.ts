import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError.js";

/** Usage: router.get("/", isAuthenticated, authorizeRoles("admin"), handler) */
export const authorizeRoles =
  (...allowedRoles: string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    console.log("AUTH USER:", req.user);   // 🔥 ADD THIS
    console.log("ALLOWED:", allowedRoles);

    if (!req.user) return next(ApiError.unauthorized());

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        ApiError.forbidden(
          `Role '${req.user.role}' is not allowed`
        )
      );
    }

    next();
  };
  