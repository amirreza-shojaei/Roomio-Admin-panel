import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import Cookies from "js-cookie";
import { TOKEN_KEYS } from "@/src/lib/api/constants";
import type { AuthUser } from "../types/index";
import { authApi } from "../api/authApi";

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;

  setUser: (user: AuthUser | null) => void;
  login: (payload: {
    username?: string;
    email?: string;
    password: string;
  }) => Promise<AuthUser>;
  logout: () => void;
  fetchMe: () => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      isInitialized: false,

      setUser: (user) =>
        set({
          user,
          isAuthenticated: !!user,
        }),

      login: async (payload) => {
        set({ isLoading: true });
        try {
          const response = await authApi.login(payload);

          if (!response.success) {
            throw new Error(response.message || "ورود ناموفق بود");
          }

          // فقط سوپر ادمین
          if (response.user.role !== "SUPER_ADMIN") {
            throw new Error("این حساب اجازه ورود به پنل سوپر ادمین را ندارد.");
          }

          Cookies.set(TOKEN_KEYS.access, response.tokens.access, {
            expires: 1,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
          });
          Cookies.set(TOKEN_KEYS.refresh, response.tokens.refresh, {
            expires: 7,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
          });

          const user: AuthUser = {
            id: response.user.id,
            username: response.user.username,
            first_name: response.user.first_name,
            last_name: response.user.last_name,
            email: response.user.email,
            role: response.user.role,
          };

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          });

          return user;
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: () => {
        Cookies.remove(TOKEN_KEYS.access);
        Cookies.remove(TOKEN_KEYS.refresh);
        set({
          user: null,
          isAuthenticated: false,
        });
      },

      fetchMe: async () => {
        try {
          const response = await authApi.getMe();
          if (response.success && response.user.role === "SUPER_ADMIN") {
            set({
              user: {
                id: response.user.id,
                first_name: response.user.first_name,
                last_name: response.user.last_name,
                email: response.user.email,
                role: response.user.role,
              },
              isAuthenticated: true,
            });
          } else {
            get().logout();
          }
        } catch {
          get().logout();
        }
      },

      initialize: async () => {
        const accessToken = Cookies.get(TOKEN_KEYS.access);
        if (!accessToken) {
          set({ isInitialized: true, isAuthenticated: false, user: null });
          return;
        }

        try {
          await get().fetchMe();
        } finally {
          set({ isInitialized: true });
        }
      },
    }),
    {
      name: "roomio-auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);