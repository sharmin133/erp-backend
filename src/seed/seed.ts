import mongoose from "mongoose";
import { env } from "../config/env.js";
import { RoleModel } from "../modules/role/role.model.js";

const run = async () => {
  await mongoose.connect(env.DB_URL);

  await RoleModel.deleteMany({});
  await RoleModel.insertMany([
    { name: "admin", permissions: ["*"], description: "Full access" },
    {
      name: "manager",
      permissions: ["product:create", "product:update", "product:delete", "product:view", "sale:create", "sale:view"],
      description: "Manages products and creates sales",
    },
    {
      name: "employee",
      permissions: ["product:view", "sale:create"],
      description: "Views products and creates sales",
    },
  ]);

  console.log("✅ Roles seeded successfully");
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});