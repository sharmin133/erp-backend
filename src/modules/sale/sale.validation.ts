import { z } from "zod";

export const createSaleSchema = z.object({
  body: z.object({
    items: z
      .array(
        z.object({
          product: z.string().min(1, "Product is required"),
          quantity: z.coerce.number().int().positive("Quantity must be > 0"),
        })
      )
      .min(1, "At least one product is required"),
  }),
});