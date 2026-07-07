import express, { type Application } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import { env } from "./config/env.js";
import { notFoundHandler, globalErrorHandler } from "./middlewares/error.middleware.js";

import authRoutes from "./modules/auth/auth.routes.js";
import userRoutes from "./modules/user/user.routes.js";
import productRoutes from "./modules/product/product.routes.js";
import saleRoutes from "./modules/sale/sale.routes.js";
import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";
import roleRoutes from "./modules/role/role.routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app: Application = express();


app.set("trust proxy", 1);

app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "ERP Backend Server is running",
  });
});
app.get("/api/health", (_req, res) => res.json({ success: true, message: "API is healthy" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/roles", roleRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;