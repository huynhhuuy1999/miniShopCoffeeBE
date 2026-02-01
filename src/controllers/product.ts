import { STATUS_CODES } from "@/constants";
import { Category, Product } from "@/models";
import { IProduct, IRequestProduct } from "@/types";
import { errorResponse, successResponse } from "@/utils/helper";
import { Request, Response } from "express";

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
    // const grouped = products.reduce((acc, product) => {
    //   const categoryId = product.category?.id || "uncategorized";
    //   if (!acc[categoryId]) acc[categoryId] = [];
    //   acc[categoryId].push(product);
    //   return acc;
    // }, {} as Record<string, typeof products>);
    // console.log("grouped", grouped);
    return successResponse<IProduct[]>(res, "Sản phẩm thành công", products);
  } catch (error: any) {
    return errorResponse(
      res,
      "Không thể lấy sản phẩm",
      "PRODUCT_RETRIEVAL_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
    );
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const productPost: IProduct = req.body;
    const newProduct = await Product.create({ ...productPost });
    return successResponse<IProduct>(
      res,
      "Tạo sản phẩm thành công",
      newProduct.dataValues
    );
  } catch (error) {
    return errorResponse(
      res,
      "Không thể tạo sản phẩm",
      "PRODUCT_CREATION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      (error as Error).message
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
        "Sản phẩm không tồn tại",
        "PRODUCT_NOT_FOUND",
        STATUS_CODES.NOT_FOUND
      );
    }
    await product.destroy();
    return successResponse<IProduct>(
      res,
      "Xóa sản phẩm thành công",
      product.dataValues
    );
  } catch (error: any) {
    return errorResponse(
      res,
      "Không thể xóa sản phẩm",
      "PRODUCT_DELETION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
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
        "Sản phẩm không tồn tại",
        "PRODUCT_NOT_FOUND",
        STATUS_CODES.NOT_FOUND
      );
    }

    await Product.update({ ...productPost }, { where: { id: productPost.id } });

    return successResponse<IProduct>(
      res,
      "Cập nhật sản phẩm thành công",
      productPost
    );
  } catch (error: any) {
    return errorResponse(
      res,
      "Không thể cập nhật sản phẩm",
      "PRODUCT_UPDATE_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
    );
  }
};
