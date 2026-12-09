export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

export const AUTH_ENDPOINTS = {
  login: "/accounts/api/v1/login/",
  refresh: "/accounts/api/v1/refresh/",
  me: "/accounts/api/v1/me/",
  changePassword: "/accounts/api/v1/change-password/",
} as const;

export const TOKEN_KEYS = {
  access: "roomio_access_token",
  refresh: "roomio_refresh_token",
} as const;

export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ORGANIZATION_ADMIN: "ORGANIZATION_ADMIN",
  STUDENT: "STUDENT",
} as const;