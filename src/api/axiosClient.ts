import { notification } from "antd";
import axios, {
  AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("access_token");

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

axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (error.response?.status === 401) {
      if (originalRequest?.url?.includes("/auth/login")) {
        return Promise.reject(error);
      }

      localStorage.removeItem("access_token");

      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    if (error.response?.status === 403) {
      if (window.location.pathname !== "/403") {
        window.location.href = "/403";
      }
      return Promise.reject(error);
    }

    if (error.response?.status === 500) {
      if (
        originalRequest?.method === "get" &&
        window.location.pathname !== "/500"
      ) {
        window.location.href = "/500";
      } else {
        notification.error({
          message: "Lỗi hệ thống",
          description: "Máy chủ đang gặp sự cố, vui lòng thử lại sau.",
        });
      }

      return Promise.reject(error);
    }

    const errorMessage =
      (error.response?.data as any)?.message || error.message || "Lỗi hệ thống";

    return Promise.reject(
      new Error(Array.isArray(errorMessage) ? errorMessage[0] : errorMessage),
    );
  },
);

export default axiosClient;
