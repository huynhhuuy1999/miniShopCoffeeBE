import express from "express";
import {
  createTable,
  deleteTable,
  getAllTable,
  updateTable,
} from "@/controllers/table";
import { requireRole } from "@/middlewares";
import { ROLE } from "@/constants";

export const tableRouter = express.Router();

tableRouter.get("/", requireRole(ROLE.STAFF), getAllTable);
tableRouter.post("/create", requireRole(ROLE.STAFF), createTable);
tableRouter.post("/delete", requireRole(ROLE.STAFF), deleteTable);
tableRouter.post("/update", requireRole(ROLE.STAFF), updateTable);
