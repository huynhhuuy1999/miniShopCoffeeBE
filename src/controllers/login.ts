import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { errorResponse, successResponse } from "@/utils/helper";
import { JWT_CONFIG } from "@/config/jwt";
import { User } from "@/models";
import { STATUS_CODES } from "@/constants";

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ where: { username } });

    if (!user)
      return errorResponse(
        res,
        "Tên đăng nhập không tồn tại",
        "USER_NOT_FOUND",
        STATUS_CODES.NOT_FOUND
      );

    const isMatch = await bcrypt.compare(
      password,
      user.dataValues.password_hash
    );

    if (!isMatch)
      return errorResponse(
        res,
        "Sai mật khẩu",
        "INVALID_PASSWORD",
        STATUS_CODES.FORBIDDEN
      );

    // ✅ Tạo token
    const token = jwt.sign(
      {
        id: user.dataValues.id,
        username: user.dataValues.username,
        role: user.dataValues.role,
      },
      JWT_CONFIG.SECRET,
      {
        expiresIn: JWT_CONFIG.EXPIRES_IN as any,
      }
    );
    return successResponse(res, "Đăng nhập thành công", { token, user });
  } catch (error: any) {
    return errorResponse(
      res,
      "Lỗi đăng nhập",
      "LOGIN_ERROR",
      STATUS_CODES.FORBIDDEN,
      error.message
    );
  }
};
