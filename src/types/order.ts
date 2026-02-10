export interface IOrder {
  id: number;
  totalAmount: number;
  status: "pending" | "confirmed" | "serving" | "completed" | "cancelled";
  table_id: number;
  typeOrder?: "BringBack" | "AtShop";
}

export interface IOrderItem {
  id: number;
  quantity: number;
  order_id: number;
  product_id: number;
  price: number;
}
