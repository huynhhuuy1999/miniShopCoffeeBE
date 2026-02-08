import express from "express";
import {
  changePassword,
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "@/controllers/user";
import { requireRole } from "@/middlewares/role";
import { ROLE } from "@/constants";

export const userRouter = express.Router();

userRouter.get("/", requireRole(ROLE.ADMIN), getAllUsers);
userRouter.post("/create", requireRole(ROLE.ADMIN), createUser);
userRouter.post("/delete", requireRole(ROLE.ADMIN), deleteUser);
userRouter.post("/update", updateUser);
userRouter.post("/change-password", changePassword);
userRouter.post("/my-info", getUserById);
