import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { ApiError } from "../../utils/ApiError.js";
import { UserModel } from "./user.model.js";

// GET /api/users - admin only: list all users (for role management)
export const getAllUsers = asyncHandler(async (_req: Request, res: Response) => {
  const users = await UserModel.find().select("-password");
  res.status(200).json(new ApiResponse("Users fetched successfully", users));
});

// PATCH /api/users/:id/role - admin only: change a user's role
export const updateUserRole = asyncHandler(async (req: Request, res: Response) => {
  const { role } = req.body;
  const allowedRoles = ["admin", "manager", "employee"];

  if (!allowedRoles.includes(role)) {
    throw ApiError.badRequest(`Role must be one of: ${allowedRoles.join(", ")}`);
  }

  const user = await UserModel.findByIdAndUpdate(
    req.params.id!,
    { role },
    { new: true, runValidators: true }
  ).select("-password");

  if (!user) throw ApiError.notFound("User not found");

  res.status(200).json(new ApiResponse("User role updated successfully", user));
});