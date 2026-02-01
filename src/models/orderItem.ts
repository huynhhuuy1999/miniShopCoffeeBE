import { DataTypes } from "sequelize";
import sequelize from "@/config/db.ts";
import Order from "./order.ts";
import Product from "./product.ts";

const OrderItem = sequelize.define("order_items", {
  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  order_id: DataTypes.INTEGER.UNSIGNED,
  product_id: DataTypes.INTEGER.UNSIGNED,
});

OrderItem.belongsTo(Order, { foreignKey: "order_id", as: "order" });
OrderItem.belongsTo(Product, { foreignKey: "product_id", as: "prod" });
Order.hasMany(OrderItem, { foreignKey: "order_id", as: "items" });

export default OrderItem;
