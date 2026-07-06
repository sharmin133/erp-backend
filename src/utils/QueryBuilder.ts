import type { Query } from "mongoose";

/**
 * Generic, reusable Query Builder — works with ANY Mongoose model.
 * ?search=phone            -> regex search on given fields
 * ?category=Electronics    -> exact filter
 * ?sort=price,-createdAt   -> comma separated, "-" prefix = desc
 * ?page=2&limit=10         -> pagination
 */
export class QueryBuilder<T> {
  public modelQuery: Query<T[], T>;
  private queryString: Record<string, any>;

  constructor(modelQuery: Query<T[], T>, queryString: Record<string, any>) {
    this.modelQuery = modelQuery;
    this.queryString = queryString;
  }

  search(searchableFields: string[]) {
    const search = this.queryString.search;
    if (search) {
      this.modelQuery = this.modelQuery.find({
        $or: searchableFields.map((field) => ({
          [field]: { $regex: search, $options: "i" },
        })),
      } as any);
    }
    return this;
  }

  filter() {
    const queryObj = { ...this.queryString };
    const excluded = ["search", "sort", "page", "limit", "fields"];
    excluded.forEach((key) => delete queryObj[key]);

    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

    this.modelQuery = this.modelQuery.find(JSON.parse(queryStr));
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortBy = (this.queryString.sort as string).split(",").join(" ");
      this.modelQuery = this.modelQuery.sort(sortBy);
    } else {
      this.modelQuery = this.modelQuery.sort("-createdAt");
    }
    return this;
  }

  paginate() {
    const page = Number(this.queryString.page) || 1;
    const limit = Number(this.queryString.limit) || 10;
    const skip = (page - 1) * limit;
    this.modelQuery = this.modelQuery.skip(skip).limit(limit);
    return this;
  }

  fields() {
    if (this.queryString.fields) {
      const fields = (this.queryString.fields as string).split(",").join(" ");
      this.modelQuery = this.modelQuery.select(fields);
    }
    return this;
  }

  build() {
    return this.modelQuery;
  }
}