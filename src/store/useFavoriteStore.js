import { create } from 'zustand';

export const useFavoriteStore = create((set) => ({
  favorites: [],

  addFavorite: (product) =>
    set((state) => ({
      favorites: [...state.favorites, product],
    })),

  removeFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.filter((item) => item.id !== id),
    })),
}));
