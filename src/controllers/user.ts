import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import { User } from "@/models";
import { IUser } from "@/types";
import { errorResponse, successResponse } from "@/utils/helper";
import { STATUS_CODES } from "@/constants";

const TEXT_RES = {
  USER_NOT_FOUND: "Người dùng không tồn tại",
  USER_RETRIEVAL_ERROR: "Không thể lấy người dùng",
  USER_CREATION_ERROR: "Không thể tạo người dùng",
  USER_DELETION_ERROR: "Không thể xóa người dùng",
  USER_UPDATE_ERROR: "Không thể cập nhật người dùng",
  PASSWORD_CHANGE_ERROR: "Không thể đổi mật khẩu",
  USER_ALREADY_EXISTS: "Người dùng đã tồn tại",
  INVALID_OLD_PASSWORD: " Mật khẩu cũ không đúng",
};

export const getAllUsers = async (_: Request, res: Response) => {
  try {
    const users: IUser[] = await User.findAll({
      raw: true,
    });
    return successResponse<IUser[]>(res, "Lấy người dùng thành công", users);
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.USER_RETRIEVAL_ERROR,
      "USER_RETRIEVAL_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { username, password, fullname, role } = req.body;

    // Validate input
    if (!username || !password || !fullname || !role) {
      return errorResponse(
        res,
        "Thiếu thông tin",
        "MISSING_FIELDS",
        STATUS_CODES.BAD_REQUEST,
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return errorResponse(
        res,
        TEXT_RES.USER_ALREADY_EXISTS,
        "USER_ALREADY_EXISTS",
        STATUS_CODES.CONFLICT,
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await User.create({
      username,
      password_hash: hashedPassword,
      fullname,
      role,
    });

    return successResponse(res, "Tạo người dùng thành công", newUser);
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.USER_CREATION_ERROR,
      "USER_CREATION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const user = await User.findByPk(id);
    if (!user) {
      return errorResponse(
        res,
        TEXT_RES.USER_NOT_FOUND,
        "USER_NOT_FOUND",
        STATUS_CODES.NOT_FOUND,
      );
    }

    await user.destroy();
    return successResponse(res, "Xóa người dùng thành công");
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.USER_DELETION_ERROR,
      "USER_DELETION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const userPost: IUser = req.body;
    const user = await User.findByPk(userPost.id);
    if (!user) {
      return errorResponse(
        res,
        TEXT_RES.USER_NOT_FOUND,
        "USER_NOT_FOUND",
        STATUS_CODES.NOT_FOUND,
      );
    }

    await User.update({ ...userPost }, { where: { id: userPost.id } });

    return successResponse(res, "Cập nhật người dùng thành công", userPost);
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.USER_UPDATE_ERROR,
      "USER_UPDATE_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const changePassword = async (req: Request, res: Response) => {
  try {
    const { id, oldPassword, newPassword } = req.body;

    const user = await User.findByPk(id);
    if (!user) {
      return errorResponse(
        res,
        TEXT_RES.USER_NOT_FOUND,
        "USER_NOT_FOUND",
        STATUS_CODES.NOT_FOUND,
      );
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password_hash);
    if (!isMatch) {
      return errorResponse(
        res,
        TEXT_RES.INVALID_OLD_PASSWORD,
        "INVALID_OLD_PASSWORD",
        STATUS_CODES.FORBIDDEN,
      );
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    await User.update({ password_hash: hashedNewPassword }, { where: { id } });

    return successResponse(res, "Đổi mật khẩu thành công");
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.PASSWORD_CHANGE_ERROR,
      "PASSWORD_CHANGE_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const user = await User.findByPk(id, { raw: true });
    if (!user) {
      return errorResponse(
        res,
        TEXT_RES.USER_NOT_FOUND,
        "USER_NOT_FOUND",
        STATUS_CODES.NOT_FOUND,
      );
    }
    return successResponse<IUser>(res, "Lấy người dùng thành công", user);
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.USER_RETRIEVAL_ERROR,
      "USER_RETRIEVAL_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};
