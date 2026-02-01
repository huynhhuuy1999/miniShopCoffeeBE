import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_CONFIG } from "@/config/jwt";
import { errorResponse } from "@/utils/helper";

export const verifyToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader?.split(" ")[1]; // Lấy token sau "Bearer "

  if (!token) return errorResponse(res, "Thiếu token", "TOKEN_MISSING", 401);

  try {
    const decoded = jwt.verify(token, JWT_CONFIG.SECRET);
    (req as any).user = decoded; // Gắn user vào request để dùng ở controller
    next();
  } catch (error: any) {
    return errorResponse(
      res,
      "Token không hợp lệ hoặc hết hạn",
      "INVALID_TOKEN",
      401,
      error.message
    );
  }
};
