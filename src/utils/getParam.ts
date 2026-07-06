import type { Request } from "express";
import { ApiError } from "./ApiError.js";

export const getIdParam = (req: Request): string => {
  const id = req.params.id;

  if (!id || Array.isArray(id)) {
    throw ApiError.badRequest("Invalid id");
  }

  return id;
};