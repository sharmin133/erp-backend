import { Router } from "express";
import { getDashboardStats } from "./dashboard.controller.js";
import { isAuthenticated } from "../../middlewares/auth.middleware.js";

const router = Router();

router.get("/stats", isAuthenticated, getDashboardStats);

export default router;