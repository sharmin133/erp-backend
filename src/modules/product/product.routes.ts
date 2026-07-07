import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "./product.controller.js";
import { isAuthenticated } from "../../middlewares/auth.middleware.js";
import { authorizePermission } from "../../middlewares/role.middleware.js";
import { upload } from "../../middlewares/upload.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { createProductSchema, updateProductSchema } from "./product.validation.js";

const router = Router();

// All logged-in roles can VIEW
router.get("/", isAuthenticated, getProducts);
router.get("/:id", isAuthenticated, getProduct);

// All write operations - fully dynamic, DB-driven permission checks
router.post(
  "/",
  isAuthenticated,
  authorizePermission("product:create"),
  upload.single("image"),
  validate(createProductSchema),
  createProduct
);

router.put(
  "/:id",
  isAuthenticated,
  authorizePermission("product:update"),
  upload.single("image"),
  validate(updateProductSchema),
  updateProduct
);

router.delete(
  "/:id",
  isAuthenticated,
  authorizePermission("product:delete"),
  deleteProduct
);

export default router;