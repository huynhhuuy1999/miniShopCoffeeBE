import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from "@/controllers/product";
import { requireRole } from "@/middlewares";
import { ROLE } from "@/constants";

export const productRouter = express.Router();

productRouter.get("/", getAllProducts);
productRouter.post("/create", requireRole(ROLE.STAFF), createProduct);
productRouter.post("/delete", requireRole(ROLE.STAFF), deleteProduct);
productRouter.post("/update", requireRole(ROLE.STAFF), updateProduct);
