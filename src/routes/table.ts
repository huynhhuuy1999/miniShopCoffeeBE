import express from "express";
import {
  createTable,
  deleteTable,
  getAllTable,
  updateTable,
  searchTable,
} from "@/controllers/table";
import { requireRole } from "@/middlewares";
import { ROLE } from "@/constants";

export const tableRouter = express.Router();

tableRouter.get("/", getAllTable);
tableRouter.post("/create", requireRole(ROLE.ADMIN), createTable);
tableRouter.post("/delete", requireRole(ROLE.ADMIN), deleteTable);
tableRouter.post("/update", requireRole(ROLE.ADMIN), updateTable);
tableRouter.get("/search", searchTable);
