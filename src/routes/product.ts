import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  searchProduct,
  updateProduct,
} from "@/controllers/product";
import { requireRole } from "@/middlewares";
import { ROLE } from "@/constants";

export const productRouter = express.Router();

productRouter.get("/", getAllProducts);
productRouter.post("/create", requireRole(ROLE.ADMIN), createProduct);
productRouter.post("/delete", requireRole(ROLE.ADMIN), deleteProduct);
productRouter.post("/update", requireRole(ROLE.ADMIN), updateProduct);
productRouter.post("/search", searchProduct);
