import { DataTypes } from "sequelize";
import sequelize from "@/config/db.ts";
import { TABLE_STATUS } from "@/constants";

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
    type: DataTypes.ENUM(TABLE_STATUS.AVAILABLE, TABLE_STATUS.OCCUPIED),
    defaultValue: TABLE_STATUS.AVAILABLE,
  },
});

export default Table;
