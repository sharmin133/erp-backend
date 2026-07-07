import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { ProductModel } from "../product/product.model.js";
import { SaleModel } from "../sale/sale.model.js";

const LOW_STOCK_THRESHOLD = 5;

export const getDashboardStats = asyncHandler(async (_req: Request, res: Response) => {
  const now = new Date();
  const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [
    totalProducts,
    totalSales,
    lowStockProducts,
    thisMonthRevenueAgg,
    lastMonthRevenueAgg,
    topSellingAgg,
    categoryAgg,
  ] = await Promise.all([
    ProductModel.countDocuments(),
    SaleModel.countDocuments(),
    ProductModel.find({ stockQuantity: { $lt: LOW_STOCK_THRESHOLD } }).select(
      "name sku stockQuantity"
    ),

    // This month's total revenue
    SaleModel.aggregate([
      { $match: { createdAt: { $gte: startOfThisMonth } } },
      { $group: { _id: null, total: { $sum: "$grandTotal" } } },
    ]),

    // Last month's total revenue (for % change comparison)
    SaleModel.aggregate([
      { $match: { createdAt: { $gte: startOfLastMonth, $lt: endOfLastMonth } } },
      { $group: { _id: null, total: { $sum: "$grandTotal" } } },
    ]),

    // Top 5 selling products by total quantity sold
    SaleModel.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.product",
          totalSold: { $sum: "$items.quantity" },
        },
      },
      { $sort: { totalSold: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      {
        $project: {
          _id: 0,
          productId: "$product._id",
          name: "$product.name",
          totalSold: 1,
        },
      },
    ]),

    // Category distribution — count of products per category
    ProductModel.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
  ]);

  const thisMonthRevenue = thisMonthRevenueAgg[0]?.total ?? 0;
  const lastMonthRevenue = lastMonthRevenueAgg[0]?.total ?? 0;

  const revenueChangePercent =
    lastMonthRevenue === 0
      ? thisMonthRevenue > 0
        ? 100
        : 0
      : Math.round(((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100);

  const totalCategoryCount = categoryAgg.reduce((sum, c) => sum + c.count, 0);
  const categoryDistribution = categoryAgg.map((c) => ({
    category: c._id as string,
    count: c.count,
    percentage: totalCategoryCount > 0 ? Math.round((c.count / totalCategoryCount) * 100) : 0,
  }));

  res.status(200).json(
    new ApiResponse("Dashboard stats fetched successfully", {
      totalProducts,
      totalSales,
      lowStockProducts,
      monthlyRevenue: {
        amount: thisMonthRevenue,
        changePercent: revenueChangePercent,
      },
      topSellingProducts: topSellingAgg,
      categoryDistribution,
    })
  );
});