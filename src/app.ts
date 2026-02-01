// import "tsconfig-paths/register.js";
import { config } from "dotenv";
import express from "express";
import cors from "cors";
import {
  productRouter,
  categoryRouter,
  userRouter,
  authRouter,
} from "./routes";
import { tableRouter } from "./routes/table";
import { requireRole, verifyToken } from "./middlewares";
import { ROLE } from "./constants";
import { orderRouter } from "./routes/order";

config();
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/products", verifyToken, productRouter);
app.use("/api/categories", verifyToken, categoryRouter);
app.use("/api/user", verifyToken, userRouter);
app.use("/api/table", verifyToken, tableRouter);
app.use("/api/orders", verifyToken, orderRouter);
app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
  res.send("Hello, TypeScript with Express!");
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
