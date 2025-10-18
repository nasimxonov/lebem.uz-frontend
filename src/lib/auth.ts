import type { LoginCredentials } from "@/types";
import { api } from "./api";

export const authService = {
  async login(credentials: LoginCredentials) {
    const data = await api.post<{ token: string }>("/auth/login", credentials);

    localStorage.setItem("token", data.token);

    return data;
  },

  async verifyToken(): Promise<boolean> {
    try {
      await api.get("/users/me");

      return true;
    } catch {
      return false;
    }
  },

  logout(): void {
    localStorage.removeItem("token");
  },

  getToken(): string | null {
    return localStorage.getItem("token");
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
