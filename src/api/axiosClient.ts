import axios, {
  AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

// 1. Khởi tạo instance
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // Nên có timeout để tránh request treo mãi mãi
});

// 2. Request Interceptor: Gắn Token
axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("access_token");

    // Kiểm tra và khởi tạo headers nếu chưa có
    if (!config.headers) {
      config.headers = {} as any;
    }

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// 3. Response Interceptor: Xử lý dữ liệu & Lỗi tập trung
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Trả về data trực tiếp để đỡ phải gọi response.data ở component
    // Tuy nhiên, nếu bạn cần status code hoặc headers ở component, hãy return response trọn vẹn.
    return response.data;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config;

    // --- XỬ LÝ LỖI 401 (UNAUTHORIZED) ---
    if (error.response?.status === 401) {
      // Case 1: Nếu lỗi 401 đến từ chính API login -> KHÔNG làm gì cả, trả lỗi về cho trang Login xử lý (hiển thị "Sai mật khẩu")
      // Nếu không chặn chỗ này, user nhập sai pass sẽ bị F5 trang web.
      if (originalRequest?.url?.includes("/auth/login")) {
        return Promise.reject(error);
      }

      // Case 2: Token hết hạn hoặc không hợp lệ khi gọi các API khác
      // Xóa sạch thông tin user
      localStorage.removeItem("access_token");
      // Có thể xóa thêm các state khác nếu cần
      // localStorage.removeItem("user_info");

      // Redirect về trang login (Hard reload để clear sạch redux/zustand store)
      // Kiểm tra nếu đang ở trang login rồi thì thôi, tránh loop
      // if (window.location.pathname !== "/login") {
      //   window.location.href = "/login";
      // }
    }

    // --- XỬ LÝ LỖI KHÁC (Optional) ---
    // Ví dụ: Format lại error message cho gọn để UI dễ hiển thị
    // NestJS thường trả về lỗi dạng: { statusCode, message, error }
    const errorMessage =
      (error.response?.data as any)?.message || error.message || "Lỗi hệ thống";

    // Ném ra một object lỗi sạch sẽ hơn
    return Promise.reject(
      new Error(Array.isArray(errorMessage) ? errorMessage[0] : errorMessage),
    );
  },
);

export default axiosClient;
