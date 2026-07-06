import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { ProductModel } from "../product/product.model.js";
import { SaleModel } from "../sale/sale.model.js";

const LOW_STOCK_THRESHOLD = 5;

export const getDashboardStats = asyncHandler(async (_req: Request, res: Response) => {
  const [totalProducts, totalSales, lowStockProducts] = await Promise.all([
    ProductModel.countDocuments(),
    SaleModel.countDocuments(),
    ProductModel.find({ stockQuantity: { $lt: LOW_STOCK_THRESHOLD } }).select(
      "name sku stockQuantity"
    ),
  ]);

  res.status(200).json(
    new ApiResponse("Dashboard stats fetched successfully", {
      totalProducts,
      totalSales,
      lowStockProducts,
    })
  );
});