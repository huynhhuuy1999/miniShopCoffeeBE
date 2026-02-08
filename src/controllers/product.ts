import { STATUS_CODES } from "@/constants";
import { Category, Product } from "@/models";
import { IProduct, IRequestProduct } from "@/types";
import { errorResponse, successResponse } from "@/utils/helper";
import { Request, Response } from "express";
import { Op } from "sequelize";

const TEXT_RES = {
  PRODUCT_NOT_FOUND: "Sản phẩm không tồn tại",
  PRODUCT_RETRIEVAL_ERROR: "Không thể lấy sản phẩm",
  PRODUCT_CREATION_ERROR: "Không thể tạo sản phẩm",
  PRODUCT_DELETION_ERROR: "Không thể xóa sản phẩm",
  PRODUCT_UPDATE_ERROR: "Không thể cập nhật sản phẩm",
  PRODUCT_SUCCESS: "Sản phẩm thành công",
};

export const getAllProducts = async (req: Request, res: Response) => {
  const requestBody: IRequestProduct = req.body;
  try {
    const products: IProduct[] = await Product.findAll({
      // raw: true,
      include: {
        model: Category,
        as: "category",
      },
    });
    return successResponse<IProduct[]>(res, TEXT_RES.PRODUCT_SUCCESS, products);
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.PRODUCT_RETRIEVAL_ERROR,
      "PRODUCT_RETRIEVAL_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const productPost: IProduct = req.body;
    const newProduct = await Product.create({ ...productPost });
    return successResponse<IProduct>(
      res,
      TEXT_RES.PRODUCT_SUCCESS,
      newProduct.dataValues,
    );
  } catch (error) {
    return errorResponse(
      res,
      TEXT_RES.PRODUCT_CREATION_ERROR,
      "PRODUCT_CREATION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      (error as Error).message,
    );
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const product = await Product.findByPk(id);
    if (!product) {
      return errorResponse(
        res,
        TEXT_RES.PRODUCT_NOT_FOUND,
        "PRODUCT_NOT_FOUND",
        STATUS_CODES.NOT_FOUND,
      );
    }
    await product.destroy();
    return successResponse<IProduct>(
      res,
      TEXT_RES.PRODUCT_SUCCESS,
      product.dataValues,
    );
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.PRODUCT_DELETION_ERROR,
      "PRODUCT_DELETION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const productPost: IProduct = req.body;
    const product = await Product.findByPk(productPost.id);
    if (!product) {
      return errorResponse(
        res,
        TEXT_RES.PRODUCT_NOT_FOUND,
        "PRODUCT_NOT_FOUND",
        STATUS_CODES.NOT_FOUND,
      );
    }

    await Product.update({ ...productPost }, { where: { id: productPost.id } });

    return successResponse<IProduct>(
      res,
      TEXT_RES.PRODUCT_SUCCESS,
      productPost,
    );
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.PRODUCT_UPDATE_ERROR,
      "PRODUCT_UPDATE_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const searchProduct = async (req: Request, res: Response) => {
  try {
    const search = req.body;
    const whereClause: any = {};

    if (search?.keyword) {
      whereClause.name = { [Op.like]: `%${search.keyword}%` };
    }

    if (search?.categoryId) {
      whereClause.category_id = search.categoryId;
    }

    const products: IProduct[] = await Product.findAll({
      where: whereClause,
      include: {
        model: Category,
        as: "category",
      },
    });

    return successResponse<IProduct[]>(res, TEXT_RES.PRODUCT_SUCCESS, products);
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.PRODUCT_RETRIEVAL_ERROR,
      "PRODUCT_RETRIEVAL_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};
