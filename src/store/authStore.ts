import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthState {
  token: string | null;
  username: string | null;
  login: (username: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      username: null,
      login: (username) =>
        set({ username, token: `fake-token-${Date.now()}` }),
      logout: () => set({ token: null, username: null }),
    }),
    { name: 'auth', storage: createJSONStorage(() => sessionStorage) },
  ),
);