import mongoose from "mongoose";
import { SaleModel } from "./sale.model.js";
import { ProductModel } from "../product/product.model.js";
import { ApiError } from "../../utils/ApiError.js";

interface SaleItemInput {
  product: string;
  quantity: number;
}

/**
 * Core business logic:
 * 1. Validate each product exists & has enough stock.
 * 2. Deduct stock atomically.
 * 3. Snapshot unit price & compute subtotal + grand total.
 * 4. Persist as sale history.
 *
 * Wrapped in a Mongo transaction so a failure partway through
 * (e.g. insufficient stock on item #3) rolls back everything.
 *
 * NOTE: Transactions require MongoDB running as a replica set
 * (default on Atlas). For local standalone mongod, either enable
 * a single-node replica set, or remove the session lines below.
 */
export const SaleService = {
  async createSale(items: SaleItemInput[], soldBy: string) {
    const session = await mongoose.startSession();
    try {
      session.startTransaction();

      let grandTotal = 0;
      const saleItems = [];

      for (const item of items) {
        const product = await ProductModel.findById(item.product).session(session);

        if (!product) {
          throw ApiError.notFound(`Product not found: ${item.product}`);
        }

        if (product.stockQuantity < item.quantity) {
          throw ApiError.badRequest(
            `Insufficient stock for "${product.name}". Available: ${product.stockQuantity}, requested: ${item.quantity}`
          );
        }

        product.stockQuantity -= item.quantity;
        await product.save({ session });

        const subtotal = product.sellingPrice * item.quantity;
        grandTotal += subtotal;

        saleItems.push({
          product: product._id,
          quantity: item.quantity,
          unitPrice: product.sellingPrice,
          subtotal,
        });
      }

      const [sale] = await SaleModel.create(
        [{ items: saleItems, grandTotal, soldBy }],
        { session }
      );

      await session.commitTransaction();
      return sale;
    } catch (err) {
      await session.abortTransaction();
      throw err;
    } finally {
      session.endSession();
    }
  },

  async getAllSales(query: Record<string, any>) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;

    return SaleModel.find()
      .populate("items.product", "name sku")
      .populate("soldBy", "name role")
      .sort("-createdAt")
      .skip((page - 1) * limit)
      .limit(limit);
  },
};