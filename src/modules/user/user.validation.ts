import { z } from "zod";

export const updateRoleValidation = z.object({
  role: z.enum(["admin", "manager", "employee"]),
});