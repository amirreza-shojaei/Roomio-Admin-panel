import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";
import Cookies from "js-cookie";
import { API_BASE_URL, AUTH_ENDPOINTS, TOKEN_KEYS } from "./constants";
import { redirect } from "next/navigation";
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token) {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15000,
});

// Request Interceptor → اضافه کردن Access Token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const accessToken = Cookies.get(TOKEN_KEYS.access);

    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor → مدیریت Refresh خودکار
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // اگر ۴۰۱ نبود یا قبلاً retry شده، مستقیم reject کن
    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    // اگر خود درخواست refresh بود، دیگه تلاش نکن
    if (originalRequest.url?.includes(AUTH_ENDPOINTS.refresh)) {
      // پاک کردن توکن‌ها و ریدایرکت به لاگین
      Cookies.remove(TOKEN_KEYS.access);
      Cookies.remove(TOKEN_KEYS.refresh);
      if (typeof window !== "undefined") {
        redirect("/login");
      }
      return Promise.reject(error);
    }

    if (isRefreshing) {
      // صف کردن درخواست‌های همزمان
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${token}`;
          }
          return apiClient(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    const refreshToken = Cookies.get(TOKEN_KEYS.refresh);

    if (!refreshToken) {
      Cookies.remove(TOKEN_KEYS.access);
      Cookies.remove(TOKEN_KEYS.refresh);
      if (typeof window !== "undefined") {
        redirect("/login");
      }
      return Promise.reject(error);
    }

    try {
      const { data } = await axios.post(
        `${API_BASE_URL}${AUTH_ENDPOINTS.refresh}`,
        { refresh: refreshToken },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const newAccessToken = data.access;

      Cookies.set(TOKEN_KEYS.access, newAccessToken, {
        expires: 1, // ۱ روز (چون access کوتاه‌مدته، اما برای سادگی)
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });

      processQueue(null, newAccessToken);

      if (originalRequest.headers) {
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
      }

      return apiClient(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      Cookies.remove(TOKEN_KEYS.access);
      Cookies.remove(TOKEN_KEYS.refresh);

      if (typeof window !== "undefined") {
        redirect("/login");
      }

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);