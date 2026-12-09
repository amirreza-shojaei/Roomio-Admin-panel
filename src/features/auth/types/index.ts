export type UserRole = "SUPER_ADMIN" | "ORGANIZATION_ADMIN" | "STUDENT";

export interface AuthUser {
  id: number;
  username?: string;
  first_name: string;
  last_name: string;
  email: string;
  role: UserRole;
}

export interface LoginPayload {
  username?: string;
  email?: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  tokens: {
    access: string;
    refresh: string;
  };
  user: AuthUser & {
    must_change_password?: boolean; // فقط برای سازگاری با پاسخ بکند، استفاده نمی‌کنیم
  };
}

export interface RefreshResponse {
  success: boolean;
  message: string;
  code?: string;
  access: string;
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
  confirm_password: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  message: string;
  code?: string;
  must_change_password?: boolean;
}

export interface MeResponse {
  success: boolean;
  message: string;
  code?: string;
  user: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    role: UserRole;
    username?: string;
  };
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  code?: string;
  errors?: Record<string, unknown>;
}