
export type Category = 'All' | 'Abstract' | 'Realistic' | 'Fantasy' | 'Cyberpunk' | 'Nature';

export interface ImageItem {
  id: string;
  src: string;
  prompt: string;
  category: Category;
  date: string;
  likes: number;
  author: string;
  dimensions: string;
}

export interface AppState {
  theme: 'light' | 'dark';
  searchQuery: string;
  selectedCategory: Category;
  toggleTheme: () => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: Category) => void;
}
