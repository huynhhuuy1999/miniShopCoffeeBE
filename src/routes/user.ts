import express from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  updateUser,
} from "@/controllers/user";
import { requireRole } from "@/middlewares/role";
import { ROLE } from "@/constants";

export const userRouter = express.Router();

userRouter.get("/", requireRole(ROLE.STAFF), getAllUsers);
userRouter.post("/create", requireRole(ROLE.STAFF), createUser);
userRouter.post("/delete", requireRole(ROLE.STAFF), deleteUser);
userRouter.post("/update", updateUser);
