import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { ApiError } from "../../utils/ApiError.js";
import { ProductService } from "./product.service.js";
import { getIdParam } from "../../utils/getParam.js";

export const createProduct = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.file) throw ApiError.badRequest("Product image is required");

    const product = await ProductService.create({
      ...req.body,
      image: `/uploads/${req.file.filename}`,
    });
    res
      .status(201)
      .json(new ApiResponse("Product created successfully", product));
  },
);

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const { items, meta } = await ProductService.getAll(req.query);
  res
    .status(200)
    .json(new ApiResponse("Products fetched successfully", items, meta));
});

export const getProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = getIdParam(req);

  const product = await ProductService.getById(id);

  res
    .status(200)
    .json(new ApiResponse("Product fetched successfully", product));
});

export const updateProduct = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getIdParam(req);

    const updateData: any = { ...req.body };

    if (req.file?.filename) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const product = await ProductService.update(id, updateData);

    res
      .status(200)
      .json(new ApiResponse("Product updated successfully", product));
  },
);

export const deleteProduct = asyncHandler(
  async (req: Request, res: Response) => {
    const id = getIdParam(req);

    await ProductService.remove(id);

    res
      .status(200)
      .json(new ApiResponse("Product deleted successfully", { deleted: true }));
  },
);
