export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data?: T;
  meta?: Record<string, any>;
  timestamp?: string;
}

// ✅ Kiểu dữ liệu chung cho phản hồi lỗi
export interface ApiErrorResponse {
  success: false;
  message: string;
  error: {
    code: string;
    details?: string | object | null;
  };
  traceId?: string;
  timestamp?: string;
}
