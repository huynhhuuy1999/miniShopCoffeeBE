import { DataTypes } from "sequelize";
import sequelize from "@/config/db.ts";
import { ROLE } from "@/constants";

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
    type: DataTypes.ENUM(ROLE.ADMIN, ROLE.STAFF),
  },
  fullname: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  phoneNumber: {
    type: DataTypes.STRING(20),
  },
});

export default User;
