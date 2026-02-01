import { login } from "@/controllers/login";
import express from "express";
export const authRouter = express.Router();

authRouter.post("/login", login);
