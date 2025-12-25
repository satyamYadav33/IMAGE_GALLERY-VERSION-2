
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, Category } from '../types';

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark',
      searchQuery: '',
      selectedCategory: 'All',
      toggleTheme: () => set((state) => {
        const newTheme = state.theme === 'light' ? 'dark' : 'light';
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
        return { theme: newTheme };
      }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedCategory: (category) => set({ selectedCategory: category }),
    }),
    {
      name: 'promptvision-storage',
    }
  )
);
