import mongoose from "mongoose";
import { SaleModel } from "./sale.model.js";
import { ProductModel } from "../product/product.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { getIO } from "../../socket/index.js";

const LOW_STOCK_THRESHOLD = 5;

interface SaleItemInput {
  product: string;
  quantity: number;
}

export const SaleService = {
  async createSale(items: SaleItemInput[], soldBy: string) {
    const session = await mongoose.startSession();
    try {
      session.startTransaction();

      let grandTotal = 0;
      const saleItems = [];
      const lowStockAlerts: { name: string; stockQuantity: number }[] = [];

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

        // Track products that just dropped below the low-stock threshold
        if (product.stockQuantity < LOW_STOCK_THRESHOLD) {
          lowStockAlerts.push({ name: product.name, stockQuantity: product.stockQuantity });
        }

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

      // --- Real-time events (bonus: websocket) ---
      const io = getIO();
      io.emit("dashboard:update");   
      io.emit("products:changed");   

      lowStockAlerts.forEach((p) => {
        io.emit("lowStock:alert", p); // Option 3 - low stock notification
      });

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