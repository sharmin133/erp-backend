import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError.js";
import { RoleModel } from "../modules/role/role.model.js";

/** Static guard */
export const authorizeRoles =
  (...allowedRoles: string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) return next(ApiError.unauthorized());
    if (!allowedRoles.includes(req.user.role)) {
      return next(
        ApiError.forbidden(
          `Role '${req.user.role}' is not allowed to access this resource`,
        ),
      );
    }
    next();
  };

export const authorizePermission =
  (permissionKey: string) =>
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (!req.user) return next(ApiError.unauthorized());

      // admin always bypasses granular permission checks
      if (req.user.role === "admin") return next();

      const role = await RoleModel.findOne({ name: req.user.role });
      if (!role || !role.permissions.includes(permissionKey)) {
        return next(ApiError.forbidden(`Missing permission: ${permissionKey}`));
      }
      next();
    } catch (err) {
      next(err);
    }
  };
