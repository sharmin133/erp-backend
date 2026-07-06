import mongoose, { Schema, type Document, type Types } from "mongoose";

export interface ISaleItem {
  product: Types.ObjectId;
  quantity: number;
  unitPrice: number; // snapshot of selling price at time of sale
  subtotal: number;
}

export interface ISale extends Document {
  items: ISaleItem[];
  grandTotal: number;
  soldBy: Types.ObjectId;
}

const saleItemSchema = new Schema<ISaleItem>(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true },
    subtotal: { type: Number, required: true },
  },
  { _id: false }
);

const saleSchema = new Schema<ISale>(
  {
    items: {
      type: [saleItemSchema],
      required: true,
      validate: (v: any[]) => v.length > 0,
    },
    grandTotal: { type: Number, required: true },
    soldBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const SaleModel = mongoose.model<ISale>("Sale", saleSchema);