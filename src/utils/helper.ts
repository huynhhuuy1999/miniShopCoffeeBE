import { ApiErrorResponse, ApiSuccessResponse } from "@/types";
import { Response } from "express";
import QRCode from "qrcode";

// ✅ Hàm phản hồi thành công
export const successResponse = <T>(
  res: Response,
  message: string,
  data?: T,
  meta?: Record<string, any>,
  status = 200
): Response<ApiSuccessResponse<T>> => {
  return res.status(status).json({
    success: true,
    message,
    data,
    meta,
    timestamp: new Date().toISOString(),
  });
};

// ✅ Hàm` phản hồi lỗi
export const errorResponse = (
  res: Response,
  message: string,
  code = "INTERNAL_ERROR",
  status = 500,
  details?: string | object | null,
  traceId?: string
): Response<ApiErrorResponse> => {
  return res.status(status).json({
    success: false,
    message,
    error: { code, details },
    traceId,
    timestamp: new Date().toISOString(),
  });
};

export const generateQRCode = async (tableCode: string) => {
  const link_QR = process.env.link_QR || "https://yourdomain.com";
  const link = `${link_QR}/table/${tableCode}`;
  return await QRCode.toDataURL(link); // trả về ảnh QR dạng base64
};

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBleGFtcGxlLmNvbSIsImlhdCI6MTc2MjM0NTI3NCwiZXhwIjoxNzYyMzQ4ODc0fQ.OJZ8B6_dHTNF-6FbLS6_NkZJJzXXBLkjp4nlaZ3Mbp4
