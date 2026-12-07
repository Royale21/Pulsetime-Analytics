import { apiClient } from "./api-client";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

/** Auth transport only — session state itself lives in stores/auth.store.ts. */
export const authService = {
  me(): Promise<AuthUser> {
    return apiClient.get<AuthUser>("/auth/me");
  },
};
