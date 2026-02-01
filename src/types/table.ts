export interface ITable {
  id: number;
  tableName: string;
  qr_code: string;
  status: "available" | "occupied";
  qr_codeNew?: string | null;
}
