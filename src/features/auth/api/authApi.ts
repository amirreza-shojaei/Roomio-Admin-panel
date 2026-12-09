import { apiClient } from "@/src/lib/api/client";
import { AUTH_ENDPOINTS } from "@/src/lib/api/constants";

import type {
  LoginPayload,
  LoginResponse,
  MeResponse,
  RefreshResponse,
  ChangePasswordPayload,
  ChangePasswordResponse,
} from "../types/index";

export const authApi = {
  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    const { data } = await apiClient.post<LoginResponse>(
      AUTH_ENDPOINTS.login,
      payload
    );

    return data;
  },

  getMe: async (): Promise<MeResponse> => {
    const { data } = await apiClient.get<MeResponse>(
      AUTH_ENDPOINTS.me
    );

    return data;
  },

  changePassword: async (
    payload: ChangePasswordPayload
  ): Promise<ChangePasswordResponse> => {
    const { data } = await apiClient.post<ChangePasswordResponse>(
      AUTH_ENDPOINTS.changePassword,
      payload
    );

    return data;
  },

  refresh: async (refreshToken: string): Promise<RefreshResponse> => {
    const { data } = await apiClient.post<RefreshResponse>(
      AUTH_ENDPOINTS.refresh,
      { refresh: refreshToken }
    );

    return data;
  },
};