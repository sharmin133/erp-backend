import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { ApiError } from "../../utils/ApiError.js";
import { RoleModel } from "./role.model.js";

export const getRoles = asyncHandler(async (_req: Request, res: Response) => {
  const roles = await RoleModel.find();
  res.status(200).json(new ApiResponse("Roles fetched successfully", roles));
});

export const updateRolePermissions = asyncHandler(async (req: Request, res: Response) => {
  const { permissions } = req.body;
  const role = await RoleModel.findByIdAndUpdate(
    req.params.id!,
    { permissions },
    { new: true, runValidators: true }
  );
  if (!role) throw ApiError.notFound("Role not found");
  res.status(200).json(new ApiResponse("Role permissions updated", role));
});