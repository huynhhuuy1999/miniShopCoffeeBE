import sequelize from "@/config/db";
import { STATUS_CODES } from "@/constants";
import { Order, Product, Table } from "@/models";
import OrderItem from "@/models/orderItem";
import { IOrder, IOrderItem } from "@/types";
import { errorResponse, successResponse } from "@/utils/helper";
import { Request, Response } from "express";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { status, table_id }: IOrder = req.body;
    const orderItems: IOrderItem[] = req.body.orderItems;
    const transaction = await sequelize.transaction();
    if (!Array.isArray(orderItems) || orderItems.length === 0) {
      return res
        .status(STATUS_CODES.BAD_REQUEST)
        .json({ message: "Danh sách sản phẩm trống!" });
    }
    // 1️⃣ Tính tổng tiền
    const totalAmount = orderItems.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0
    );
    // 2️⃣ Tạo order mới
    const newOrder = await Order.create(
      {
        status: status || "pending",
        table_id: table_id,
        totalAmount,
      },
      { transaction }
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
      "Tạo đơn hàng thành công",
      orderCreated
    );
  } catch (error: any) {
    return errorResponse(
      res,
      "Không thể tạo đơn hàng",
      "ORDER_CREATION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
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
    return successResponse<IOrder[]>(res, "Lấy đơn hàng thành công", allOrders);
  } catch (error: any) {
    return errorResponse(
      res,
      "Không thể lấy đơn hàng",
      "ORDER_RETRIEVAL_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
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
        "Đơn hàng không tồn tại",
        "ORDER_NOT_FOUND",
        STATUS_CODES.NOT_FOUND
      );
    }
    await Order.update({ status }, { where: { id } });
    return successResponse<IOrder>(
      res,
      "Cập nhật trạng thái đơn hàng thành công",
      {
        ...order.dataValues,
        status,
      }
    );
  } catch (error: any) {
    return errorResponse(
      res,
      "Không thể cập nhật trạng thái đơn hàng",
      "ORDER_UPDATE_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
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
        "Đơn hàng không tồn tại",
        "ORDER_NOT_FOUND",
        STATUS_CODES.NOT_FOUND
      );
    }
    await OrderItem.destroy({ where: { order_id: id }, transaction });
    await order.destroy({ transaction });
    await transaction.commit();
    return successResponse(res, "Xóa đơn hàng thành công");
  } catch (error: any) {
    await transaction.rollback();
    return errorResponse(
      res,
      "Không thể xóa đơn hàng",
      "ORDER_DELETION_ERROR",
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      error.message
    );
  }
};
