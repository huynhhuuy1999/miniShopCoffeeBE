export const JWT_CONFIG = {
  SECRET: (process.env.JWT_SECRET as string) || "123456a",
  EXPIRES_IN: "7d", // hoặc '7d' nếu bạn muốn token sống lâu hơn, 1h
};
