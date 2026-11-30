import { isAxiosError } from 'axios';
import { create } from 'zustand';
import { api } from '../lib/api';
import { getErrorMessage } from '../lib/error';
import type { LoginData, RegisterData, User } from '../types/user';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  initialized: boolean; 
  register: (data: RegisterData) => Promise<boolean>;
  login: (data: LoginData) => Promise<boolean>;
  fetchMe: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => {
  const login = async (data: LoginData): Promise<boolean> => {
    set({ loading: true, error: null });
    try {
      const { data: user } = await api.post<User>('/auth/login', data);
      set({ user, loading: false });
      return true;
    } catch (error) {
      set({ loading: false, error: getErrorMessage(error) });
      return false;
    }
  };

  return {
    user: null,
    loading: false,
    error: null,
    initialized: false,
    login,

    register: async (data) => {
      set({ loading: true, error: null });
      try {
        await api.post<User>('/auth/register', data);
      } catch (error) {
        set({ loading: false, error: getErrorMessage(error) });
        return false;
      }
      return login(data);
    },

    fetchMe: async () => {
      try {
        const { data: user } = await api.get<User>('/auth/me');
        set({ user, initialized: true });
      } catch (error) {
        const isGuest = isAxiosError(error) && error.response?.status === 401;
        set({ user: null, initialized: true, error: isGuest ? null : getErrorMessage(error) });
      }
    },

    clearError: () => set({ error: null }),
  };
});
