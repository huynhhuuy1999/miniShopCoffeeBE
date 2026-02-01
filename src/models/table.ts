import { DataTypes } from "sequelize";
import sequelize from "@/config/db.ts";

export const Table = sequelize.define<any>("Table", {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  tableName: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  qr_code: {
    type: DataTypes.STRING(255),
    unique: true,
  },
  status: {
    type: DataTypes.ENUM("available", "occupied"),
    defaultValue: "available",
  },
});

export default Table;
