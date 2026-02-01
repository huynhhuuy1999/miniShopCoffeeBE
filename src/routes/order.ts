import { ROLE } from "@/constants";
import {
  createOrder,
  deleteOrder,
  getAllOrders,
  updateOrderStatus,
} from "@/controllers/order";
import { requireRole } from "@/middlewares";
import express from "express";
export const orderRouter = express.Router();

orderRouter.get("/", requireRole(ROLE.STAFF), getAllOrders);
orderRouter.post("/create", createOrder);
orderRouter.post("/delete", requireRole(ROLE.STAFF), deleteOrder);
orderRouter.post("/update", requireRole(ROLE.STAFF), updateOrderStatus);
