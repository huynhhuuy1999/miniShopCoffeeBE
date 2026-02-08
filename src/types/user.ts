export interface IUser {
  id: number;
  username: string;
  password_hash: string;
  phoneNumber?: string;
  fullname: string;
  role: "customer" | "staff";
}
