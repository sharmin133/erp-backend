import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { ApiError } from "../../utils/ApiError.js";
import { ProductService } from "./product.service.js";
import { getIO } from "../../socket/index.js";

export const createProduct = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) throw ApiError.badRequest("Product image is required");

  const product = await ProductService.create({
    ...req.body,
    image: req.file.path, // Cloudinary returns the full HTTPS URL directly
  });

  getIO().emit("products:changed");

  res.status(201).json(new ApiResponse("Product created successfully", product));
});

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const { items, meta } = await ProductService.getAll(req.query);
  res.status(200).json(new ApiResponse("Products fetched successfully", items, meta));
});

export const getProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await ProductService.getById(req.params.id as string);
  res.status(200).json(new ApiResponse("Product fetched successfully", product));
});

export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
  const updateData: any = { ...req.body };
  if (req.file) updateData.image = req.file.path; // Cloudinary full URL

  const product = await ProductService.update(req.params.id as string, updateData);
  getIO().emit("products:changed");

  res.status(200).json(new ApiResponse("Product updated successfully", product));
});

export const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
  await ProductService.remove(req.params.id as string);
  getIO().emit("products:changed");

  res.status(200).json(new ApiResponse("Product deleted successfully", null));
});