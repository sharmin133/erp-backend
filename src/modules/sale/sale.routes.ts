import { Router } from "express";
import { createSale, getSales } from "./sale.controller.js";
import { isAuthenticated } from "../../middlewares/auth.middleware.js";
import { authorizeRoles } from "../../middlewares/role.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { createSaleSchema } from "./sale.validation.js";

const router = Router();

// admin, manager, employee can ALL create sales
router.post(
  "/",
  isAuthenticated,
  authorizeRoles("admin", "manager", "employee"),
  validate(createSaleSchema),
  createSale
);

// sales history view - admin & manager only
router.get("/", isAuthenticated, authorizeRoles("admin", "manager"), getSales);

export default router;