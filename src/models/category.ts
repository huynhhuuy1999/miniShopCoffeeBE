import { DataTypes } from "sequelize";
import sequelize from "@/config/db";

export const Category = sequelize.define<any>(
  "Categories",
  {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: DataTypes.TEXT,
  },
  {
    timestamps: false,
  }
);

export default Category;
