import { create } from 'zustand';

// Skeleton auth store. Real session handling comes from Supabase Auth in a
// later task; this shape lets components start referencing `user` and `role`
// today without churn later.

export const useAuthStore = create((set) => ({
  user: null,
  role: 'guest', // 'guest' | 'customer' | 'admin'
  isLoading: false,

  setUser: (user) => set({ user, role: user?.role ?? (user ? 'customer' : 'guest') }),
  signOut: () => set({ user: null, role: 'guest' }),
}));
