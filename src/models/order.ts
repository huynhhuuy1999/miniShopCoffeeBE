import { DataTypes } from "sequelize";
// import sequelize from "../config/db.ts";
import sequelize from "@/config/db";
import Table from "./table.ts";
import { ORDER_STATUS, TYPE_ORDER } from "@/constants/index.ts";

export const Order = sequelize.define<any>("Order", {
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  status: {
    type: DataTypes.ENUM(
      ORDER_STATUS.PENDING,
      ORDER_STATUS.SERVING,
      ORDER_STATUS.COMPLETED,
      ORDER_STATUS.CANCELLED,
    ),
    defaultValue: ORDER_STATUS.PENDING,
  },
  table_id: DataTypes.INTEGER.UNSIGNED,
  typeOrder: {
    type: DataTypes.ENUM(TYPE_ORDER.BRING_BACK, TYPE_ORDER.AT_SHOP),
    defaultValue: TYPE_ORDER.AT_SHOP,
  },
});

Order.belongsTo(Table, { foreignKey: "table_id", as: "table" });
Table.hasMany(Order, { foreignKey: "table_id", as: "orders" });

export default Order;
