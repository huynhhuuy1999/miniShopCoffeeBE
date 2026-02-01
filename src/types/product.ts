import { ICategory } from "./category";

export interface IProduct {
  id: number;
  name: string;
  description?: string;
  price: number;
  category_id: number;
  image_url?: string;
  is_available?: boolean;
  category?: ICategory;
}

export interface IRequestProduct {}
