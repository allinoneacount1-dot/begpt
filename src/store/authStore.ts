
import { create } from 'zustand';
import type { User, Profile, Wallet, Subscription } from '@/types';

interface AuthState {
  user: User | null;
  profile: Profile | null;
  wallet: Wallet | null;
  subscription: Subscription | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setProfile: (profile: Profile) => void;
  setWallet: (wallet: Wallet | null) => void;
  setSubscription: (sub: Subscription | null) => void;
  setUser: (user: User) => void;
  setAuthenticated: (v: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  profile: null,
  wallet: null,
  subscription: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (_email: string, _password: string) => {
    set({ isLoading: true });
    try {
      // Supabase auth will be integrated in Step 3
      set({ isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  logout: () => {
    set({
      user: null,
      profile: null,
      wallet: null,
      subscription: null,
      isAuthenticated: false,
    });
  },

  setProfile: (profile) => set({ profile }),
  setWallet: (wallet) => set({ wallet }),
  setSubscription: (subscription) => set({ subscription }),
  setUser: (user) =>
    set({
      user,
      profile: user.profile,
      wallet: user.wallet,
      subscription: user.subscription,
      isAuthenticated: true,
    }),
  setAuthenticated: (v) => set({ isAuthenticated: v }),
}));
