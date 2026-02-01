export interface IUser {
  id: number;
  username: string;
  password_hash: string;
  role: "customer" | "staff";
}
