import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { SaleService } from "./sale.service.js";

export const createSale = asyncHandler(async (req: Request, res: Response) => {
  const { items } = req.body;
  const sale = await SaleService.createSale(items, req.user!.id);
  res.status(201).json(new ApiResponse("Sale created successfully", sale));
});

export const getSales = asyncHandler(async (req: Request, res: Response) => {
  const sales = await SaleService.getAllSales(req.query);
  res.status(200).json(new ApiResponse("Sales fetched successfully", sales));
});