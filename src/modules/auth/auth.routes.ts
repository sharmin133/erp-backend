import { Router } from "express";
import { register, login, logoutUser, getMe } from "./auth.controller.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { registerSchema, loginSchema } from "./auth.validation.js";
import { isAuthenticated } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/logout", logoutUser);
router.get("/me", isAuthenticated, getMe);

export default router;