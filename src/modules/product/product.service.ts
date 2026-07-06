import { ProductModel, type IProduct } from "./product.model.js";
import { QueryBuilder } from "../../utils/QueryBuilder.js";
import { ApiError } from "../../utils/ApiError.js";

export const ProductService = {
  async create(data: Partial<IProduct>) {
    return ProductModel.create(data);
  },

  async getAll(query: Record<string, any>) {
    const qb = new QueryBuilder<IProduct>(ProductModel.find(), query)
      .search(["name", "sku", "category"])
      .filter()
      .sort()
      .fields()
      .paginate();

    const [items, total] = await Promise.all([
      qb.build(),
      ProductModel.countDocuments(),
    ]);

    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;

    return {
      items,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  },

  async getById(id: string) {
    const product = await ProductModel.findById(id);
    if (!product) throw ApiError.notFound("Product not found");
    return product;
  },

  async update(id: string, data: Partial<IProduct>) {
    const product = await ProductModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!product) throw ApiError.notFound("Product not found");
    return product;
  },

  async remove(id: string) {
    const product = await ProductModel.findByIdAndDelete(id);
    if (!product) throw ApiError.notFound("Product not found");
    return product;
  },
};
