import mongoose, { Schema, type Document } from "mongoose";

export interface IRole extends Document {
  name: string;
  permissions: string[];
  description?: string;
}

const roleSchema = new Schema<IRole>(
  {
    name: { type: String, required: true, unique: true },
    permissions: [{ type: String }],
    description: String,
  },
  { timestamps: true }
);

export const RoleModel = mongoose.model<IRole>("Role", roleSchema);