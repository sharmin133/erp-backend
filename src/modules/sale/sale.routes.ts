import { Router } from "express";
import { createSale, getSales } from "./sale.controller.js";
import { isAuthenticated } from "../../middlewares/auth.middleware.js";
import { authorizePermission } from "../../middlewares/role.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { createSaleSchema } from "./sale.validation.js";

const router = Router();

router.post(
  "/",
  isAuthenticated,
  authorizePermission("sale:create"),
  validate(createSaleSchema),
  createSale
);

router.get(
  "/",
  isAuthenticated,
  authorizePermission("sale:view"),
  getSales
);

export default router;