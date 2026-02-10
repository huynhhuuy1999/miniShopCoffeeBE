import sequelize from "@/config/db";
import { ORDER_STATUS, STATUS_CODES, TYPE_ORDER } from "@/constants";
import { Order, Product, Table } from "@/models";
import OrderItem from "@/models/orderItem";
import { IOrder, IOrderItem } from "@/types";
import { errorResponse, successResponse } from "@/utils/helper";
import { Request, Response } from "express";

const TEXT_RES = {
  ORDER_NOT_FOUND: "Đơn hàng không tồn tại",
  ORDER_RETRIEVAL_ERROR: "Không thể lấy đơn hàng",
  ORDER_CREATION_ERROR: "Không thể tạo đơn hàng",
  ORDER_DELETION_ERROR: "Không thể xóa đơn hàng",
  ORDER_UPDATE_ERROR: "Không thể cập nhật đơn hàng",
  LIST_ORDER_EMPTY: "Danh sách sản phẩm trống",
  CREATE_ORDER_SUCCESS: "Tạo đơn hàng thành công",
  ORDER_SUCCESS: "Đơn hàng thành công",
  RETRIEVE_ORDERS_SUCCESS: "Lấy danh sách đơn hàng thành công",
  UPDATE_ORDER_STATUS_SUCCESS: "Cập nhật trạng thái đơn hàng thành công",
  DELETE_ORDER_SUCCESS: "Xóa đơn hàng thành công",
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { status, table_id, typeOrder }: IOrder = req.body;
    const orderItems: IOrderItem[] = req.body.orderItems;
    const transaction = await sequelize.transaction();
    if (!Array.isArray(orderItems) || orderItems.length === 0) {
      return res
        .status(STATUS_CODES.BAD_REQUEST)
        .json({ message: TEXT_RES.LIST_ORDER_EMPTY });
    }
    // 1️⃣ Tính tổng tiền
    const totalAmount = orderItems.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0,
    );
    // 2️⃣ Tạo order mới
    const newOrder = await Order.create(
      {
        status: status || ORDER_STATUS.PENDING,
        table_id: table_id,
        totalAmount,
        typeOrder: typeOrder || TYPE_ORDER.AT_SHOP,
      },
      { transaction },
    );

    // 3️⃣ Chuẩn bị dữ liệu cho OrderItem
    const orderItemsData = orderItems.map((item: IOrderItem) => ({
      order_id: newOrder.id,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price,
    }));

    // 4️⃣ Thêm nhiều OrderItem một lần
    await OrderItem.bulkCreate(orderItemsData, { transaction });

    // 5️⃣ Commit transaction
    await transaction.commit();

    // 6️⃣ Lấy lại dữ liệu kèm chi tiết orderItems (và cả product)
    const orderCreated = await Order.findByPk(newOrder.id, {
      include: [
        {
          model: OrderItem,
          as: "items",
          include: [
            {
              model: Product,
              as: "prod",
            },
          ],
        },
        {
          model: Table,
          as: "table",
        },
      ],
    });

    return successResponse<IOrder>(
      res,
      TEXT_RES.CREATE_ORDER_SUCCESS,
      orderCreated,
    );
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.ORDER_CREATION_ERROR,
      "ORDER_CREATION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const allOrders = await Order.findAll({
      include: [
        {
          model: OrderItem,
          as: "items",
          include: [
            {
              model: Product,
              as: "prod",
            },
          ],
        },
        {
          model: Table,
          as: "table",
        },
      ],
    });
    return successResponse<IOrder[]>(
      res,
      TEXT_RES.RETRIEVE_ORDERS_SUCCESS,
      allOrders,
    );
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.ORDER_RETRIEVAL_ERROR,
      "ORDER_RETRIEVAL_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const { id, status } = req.body;
    const order = await Order.findByPk(id);
    if (!order) {
      return errorResponse(
        res,
        TEXT_RES.ORDER_NOT_FOUND,
        "ORDER_NOT_FOUND",
        STATUS_CODES.NOT_FOUND,
      );
    }
    await Order.update({ status }, { where: { id } });
    return successResponse<IOrder>(res, TEXT_RES.UPDATE_ORDER_STATUS_SUCCESS, {
      ...order.dataValues,
      status,
    });
  } catch (error: any) {
    return errorResponse(
      res,
      TEXT_RES.ORDER_UPDATE_ERROR,
      "ORDER_UPDATE_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  const transaction = await sequelize.transaction();
  try {
    const { id } = req.body;

    const order = await Order.findByPk(id);
    if (!order) {
      return errorResponse(
        res,
        TEXT_RES.ORDER_NOT_FOUND,
        "ORDER_NOT_FOUND",
        STATUS_CODES.NOT_FOUND,
      );
    }
    await OrderItem.destroy({ where: { order_id: id }, transaction });
    await order.destroy({ transaction });
    await transaction.commit();
    return successResponse(res, TEXT_RES.DELETE_ORDER_SUCCESS);
  } catch (error: any) {
    await transaction.rollback();
    return errorResponse(
      res,
      TEXT_RES.ORDER_DELETION_ERROR,
      "ORDER_DELETION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};
