import express from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  updateCategory,
} from "@/controllers/category";
import { requireRole } from "@/middlewares";
import { ROLE } from "@/constants";

export const categoryRouter = express.Router();

categoryRouter.get("/", getAllCategories);
categoryRouter.post("/create", requireRole(ROLE.STAFF), createCategory);
categoryRouter.post("/update", requireRole(ROLE.STAFF), updateCategory);
categoryRouter.post("/delete", requireRole(ROLE.STAFF), deleteCategory);
