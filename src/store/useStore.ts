import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Client } from "@/types/client";

interface Store {
  favorites: Client[];
  toggleFavorite: (client: Client) => void;
  dark: boolean;
  toggleDark: () => void;
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (client) =>
        set((s) => ({
          favorites: s.favorites.some((f) => f.id === client.id)
            ? s.favorites.filter((f) => f.id !== client.id)
            : [...s.favorites, client],
        })),
      dark: false,
      toggleDark: () => set((s) => ({ dark: !s.dark })),
    }),
    { name: "agency-store" }
  )
);