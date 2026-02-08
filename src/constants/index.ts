export const STATUS_CODES = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

export const ROLE = {
  STAFF: "staff",
  ADMIN: "admin",
};

export const TABLE_STATUS = {
  AVAILABLE: "available",
  OCCUPIED: "occupied",
};

export const ORDER_STATUS = {
  PENDING: "pending",
  SERVING: "serving",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

export const TYPE_ORDER = {
  BRING_BACK: "BringBack",
  AT_SHOP: "AtShop",
};
