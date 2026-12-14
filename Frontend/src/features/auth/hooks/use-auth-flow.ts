import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AuthFlowState {
  email: string | null;
  setEmail: (email: string) => void;
  clearEmail: () => void;
}

export const useAuthFlowStore = create<AuthFlowState>()(
  persist(
    (set) => ({
      email: null,
      setEmail: (email) => set({ email }),
      clearEmail: () => set({ email: null }),
    }),
    {
      name: "api-train-auth-flow",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ email: state.email }),
    },
  ),
);
