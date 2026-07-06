import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "./product.controller.js";
import { isAuthenticated } from "../../middlewares/auth.middleware.js";
import { authorizeRoles } from "../../middlewares/role.middleware.js";
import { upload } from "../../middlewares/upload.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import {
  createProductSchema,
  updateProductSchema,
} from "./product.validation.js";

const router = Router();

// All roles can VIEW
router.get("/", isAuthenticated, getProducts);
router.get("/:id", isAuthenticated, getProduct);

// Only admin & manager can create/update/delete
router.post(
  "/",
  isAuthenticated,
  authorizeRoles("admin", "manager"),
  upload.single("image"),
  validate(createProductSchema),
  createProduct,
);

router.put(
  "/:id",
  isAuthenticated,
  authorizeRoles("admin", "manager"),
  upload.single("image"),
  validate(updateProductSchema),
  updateProduct,
);

router.delete(
  "/:id",
  isAuthenticated,
  authorizeRoles("admin", "manager"),
  deleteProduct,
);

export default router;
