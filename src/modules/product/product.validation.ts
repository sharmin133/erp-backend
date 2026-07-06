import { z } from "zod";

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Product name is required"),
    sku: z.string().min(1, "SKU is required"),
    category: z.string().min(1, "Category is required"),
    purchasePrice: z.coerce.number().nonnegative(),
    sellingPrice: z.coerce.number().nonnegative(),
    stockQuantity: z.coerce.number().int().nonnegative(),
  }),
});

export const updateProductSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    sku: z.string().optional(),
    category: z.string().optional(),
    purchasePrice: z.coerce.number().nonnegative().optional(),
    sellingPrice: z.coerce.number().nonnegative().optional(),
    stockQuantity: z.coerce.number().int().nonnegative().optional(),
  }),
});
