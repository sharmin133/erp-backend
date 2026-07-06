import { Router } from "express";
import { getAllUsers, updateUserRole } from "./user.controller.js";
import { isAuthenticated } from "../../middlewares/auth.middleware.js";
import { authorizeRoles } from "../../middlewares/role.middleware.js";

const router = Router();

router.get("/", isAuthenticated, authorizeRoles("admin"), getAllUsers);
router.patch("/:id/role", isAuthenticated, authorizeRoles("admin"), updateUserRole);

export default router;