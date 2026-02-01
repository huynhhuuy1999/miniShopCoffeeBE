import { DataTypes } from "sequelize";
import sequelize from "@/config/db.ts";

export const User = sequelize.define<any>("Users", {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  username: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  },
  password_hash: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("customer", "staff"),
  },
  fullname: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
});

export default User;
