import { STATUS_CODES } from "@/constants";
import { Category } from "@/models";
import { ICategory } from "@/types";
import { errorResponse, successResponse } from "@/utils/helper";
import { Request, Response } from "express";

export const getAllCategories = async (_: Request, res: Response) => {
  try {
    const categories: ICategory[] = await Category.findAll();
    return successResponse(res, "Lấy thông tin loại thành công", categories);
  } catch (error: any) {
    return errorResponse(
      res,
      "Không thể lấy loại",
      "CATEGORY_RETRIEVAL_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
    );
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const categoryPost: ICategory = req.body;
    const newCategory = await Category.create({ ...categoryPost });
    return successResponse<ICategory>(
      res,
      "Tạo loại thành công",
      newCategory.dataValues
    );
  } catch (error: any) {
    return errorResponse(
      res,
      "Không thể tạo loại",
      "CATEGORY_CREATION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
    );
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const categoryPost: ICategory = req.body;
    const category = await Category.findByPk(categoryPost.id);
    if (!category) {
      return errorResponse(
        res,
        "Loại không tồn tại",
        "CATEGORY_NOT_FOUND",
        STATUS_CODES.NOT_FOUND
      );
    }
    await Category.update(
      { ...categoryPost },
      { where: { id: categoryPost.id } }
    );
    return successResponse<ICategory>(
      res,
      "Cập nhật loại thành công",
      category
    );
  } catch (error: any) {
    return errorResponse(
      res,
      "Không thể cập nhật loại",
      "CATEGORY_UPDATE_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
    );
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const category = await Category.findByPk(id);

    if (!category) {
      return errorResponse(
        res,
        "Loại không tồn tại",
        "CATEGORY_NOT_FOUND",
        STATUS_CODES.NOT_FOUND
      );
    }
    await category.destroy();
    return successResponse(res, "Xóa loại thành công");
  } catch (error: any) {
    return errorResponse(
      res,
      "Không thể xóa loại",
      "CATEGORY_DELETION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
    );
  }
};
