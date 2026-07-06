import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { AuthService } from "./auth.service.js";
import { UserModel } from "../user/user.model.js";
import { cookieOptions } from "../../utils/cookieOptions.js";

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  const { token, user } = await AuthService.register(name, email, password);

  res.cookie("token", token, cookieOptions);
  res.status(201).json(new ApiResponse("Account created successfully", { user }));
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const { token, user } = await AuthService.login(email, password);

  res.cookie("token", token, cookieOptions);
  res.status(200).json(new ApiResponse("Login successful", { user }));
});

export const logoutUser = asyncHandler(async (_req: Request, res: Response) => {
  res.clearCookie("token", cookieOptions);
  res.status(200).json(new ApiResponse("Logged out successfully", null));
});

// GET /api/auth/me — frontend eta call kore app load-e Redux rehydrate kore
export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const user = await UserModel.findById(req.user!.id);
  res.status(200).json(new ApiResponse("Profile fetched", user));
});