import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Store {
  favorites: number[];
  toggleFavorite: (id: number) => void;
  dark: boolean;
  toggleDark: () => void;
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [...s.favorites, id],
        })),
      dark: false,
      toggleDark: () => set((s) => ({ dark: !s.dark })),
    }),
    { name: "agency-store" }
  )
);