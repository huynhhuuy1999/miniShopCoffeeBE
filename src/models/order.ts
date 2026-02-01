import { DataTypes } from "sequelize";
// import sequelize from "../config/db.ts";
import sequelize from "@/config/db";
import Table from "./table.ts";

export const Order = sequelize.define<any>("Order", {
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  status: {
    type: DataTypes.ENUM(
      "pending",
      "confirmed",
      "serving",
      "completed",
      "cancelled"
    ),
    defaultValue: "pending",
  },
  table_id: DataTypes.INTEGER.UNSIGNED,
});

Order.belongsTo(Table, { foreignKey: "table_id", as: "table" });
Table.hasMany(Order, { foreignKey: "table_id", as: "orders" });

export default Order;
