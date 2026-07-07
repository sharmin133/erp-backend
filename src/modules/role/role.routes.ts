import { Router } from "express";
import { getRoles, updateRolePermissions } from "./role.controller.js";
import { isAuthenticated } from "../../middlewares/auth.middleware.js";
import { authorizeRoles } from "../../middlewares/role.middleware.js";

const router = Router();

router.get("/", isAuthenticated, authorizeRoles("admin"), getRoles);
router.put("/:id", isAuthenticated, authorizeRoles("admin"), updateRolePermissions);

export default router;