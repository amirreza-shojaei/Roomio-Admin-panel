
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

type ApiRequestOptions = RequestInit;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  if (!API_BASE_URL) {
    throw new ApiError(
      "آدرس API در فایل .env.local تنظیم نشده است.",
      0,
    );
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...options.headers,
    },
    cache: options.cache ?? "no-store",
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      data?.message ||
      (response.status === 401
        ? "برای دسترسی به این بخش باید وارد حساب کاربری شوید."
        : response.status === 403
          ? "شما مجوز دسترسی به این بخش را ندارید."
          : `خطا در ارتباط با سرور (${response.status})`);

    throw new ApiError(message, response.status, data?.code);
  }

  return data as T;
}
