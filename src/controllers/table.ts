import { STATUS_CODES } from "@/constants";
import { Table } from "@/models";
import { ITable } from "@/types";
import { errorResponse, generateQRCode, successResponse } from "@/utils/helper";
import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";

export const TEXT_RES = {
  TABLE_NOT_FOUND: "Bàn không tồn tại",
  TABLE_RETRIEVAL_ERROR: "Không thể lấy thông tin bàn",
  TABLE_CREATION_ERROR: "Không thể tạo bàn",
  TABLE_DELETION_ERROR: "Không thể xóa bàn",
  TABLE_UPDATE_ERROR: "Không thể cập nhật bàn",
  TABLE_SUCCESS: "Lấy thông tin bàn thành công",
};

export const getAllTable = async (_: Request, res: Response) => {
  try {
    const tables: ITable[] = await Table.findAll({
      raw: true,
    });
    return successResponse<ITable[]>(res, TEXT_RES.TABLE_SUCCESS, tables);
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.TABLE_RETRIEVAL_ERROR,
      "TABLE_RETRIEVAL_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const createTable = async (req: Request, res: Response) => {
  try {
    const { tableName, status } = req.body;
    const code = `CF-${uuidv4().slice(0, 6).toUpperCase()}`;
    const qrCode = await generateQRCode(code);
    const newTable = await Table.create({
      tableName: tableName,
      qr_code: code,
      status: status,
    });
    return successResponse<ITable>(res, "Tạo bàn thành công", {
      ...newTable.dataValues,
      qr_code: qrCode,
    });
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.TABLE_CREATION_ERROR,
      "TABLE_CREATION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const deleteTable = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const table = await Table.findByPk(id);
    if (!table) {
      return errorResponse(
        res,
        TEXT_RES.TABLE_NOT_FOUND,
        "TABLE_NOT_FOUND",
        STATUS_CODES.NOT_FOUND,
      );
    }
    await table.destroy();
    return successResponse(res, TEXT_RES.TABLE_SUCCESS, null);
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.TABLE_DELETION_ERROR,
      "TABLE_DELETION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const updateTable = async (req: Request, res: Response) => {
  try {
    const tablePost: ITable = req.body;
    const table = await Table.findByPk(tablePost.id);
    if (!table) {
      return errorResponse(
        res,
        TEXT_RES.TABLE_NOT_FOUND,
        "TABLE_NOT_FOUND",
        STATUS_CODES.NOT_FOUND,
      );
    }
    const checkChangeCode = tablePost.qr_code !== table.qr_code;
    let newQRCode = null;
    if (checkChangeCode) {
      newQRCode = await generateQRCode(tablePost.qr_code);
    }
    await Table.update({ ...tablePost }, { where: { id: tablePost.id } });

    return successResponse<ITable>(res, TEXT_RES.TABLE_SUCCESS, {
      ...tablePost,
      qr_codeNew: newQRCode,
    });
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.TABLE_UPDATE_ERROR,
      "TABLE_UPDATE_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const searchTable = async (req: Request, res: Response) => {
  try {
    const { status } = req.query;
    const whereClause: any = {};
    if (status !== undefined) {
      whereClause.status = status;
    }
    const tables: ITable[] = await Table.findAll({
      where: whereClause,
    });

    return successResponse<ITable[]>(res, TEXT_RES.TABLE_SUCCESS, tables);
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.TABLE_RETRIEVAL_ERROR,
      "TABLE_RETRIEVAL_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};
