
import React, { useState, useEffect, useMemo } from 'react';
import Masonry from 'react-masonry-css';
import { useInView } from 'react-intersection-observer';
import { useStore } from '../store/useStore';
import { MOCK_IMAGES } from '../data/mockData';
import ImageCard from './ImageCard';
import { Category } from '../types';
import { motion } from 'framer-motion';

const GalleryGrid: React.FC = () => {
  const { searchQuery, selectedCategory, setSelectedCategory } = useStore();
  const [items, setItems] = useState(MOCK_IMAGES.slice(0, 15));
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: '100px',
  });

  // Filter items based on global state
  const filteredItems = useMemo(() => {
    let result = MOCK_IMAGES.filter(item => {
      const matchesSearch = item.prompt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
    return result;
  }, [searchQuery, selectedCategory]);

  // Handle infinite scroll simulation
  useEffect(() => {
    if (inView && hasMore && searchQuery === '' && selectedCategory === 'All') {
      const nextBatch = MOCK_IMAGES.slice(page * 15, (page + 1) * 15);
      if (nextBatch.length > 0) {
        setItems(prev => [...prev, ...nextBatch]);
        setPage(prev => prev + 1);
      } else {
        setHasMore(false);
      }
    }
  }, [inView, hasMore, page, searchQuery, selectedCategory]);

  const breakpointColumns = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1
  };

  const categories: Category[] = ['All', 'Abstract', 'Realistic', 'Fantasy', 'Cyberpunk', 'Nature'];

  // Current items to display
  const displayItems = (searchQuery !== '' || selectedCategory !== 'All') ? filteredItems : items;

  return (
    <section id="gallery" className="py-20 bg-slate-50 dark:bg-darker">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Art Gallery</h2>
            <p className="text-slate-500 dark:text-slate-400">Discover prompts that define visual excellence.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-primary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {displayItems.length > 0 ? (
          <Masonry
            breakpointCols={breakpointColumns}
            className="masonry-grid"
            columnClassName="masonry-grid_column"
          >
            {displayItems.map((image, index) => (
              <ImageCard key={image.id} image={image} index={index} />
            ))}
          </Masonry>
        ) : (
          <div className="py-20 text-center">
             <div className="text-slate-300 dark:text-slate-600 mb-4 flex justify-center">
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-current flex items-center justify-center">
                  ?
                </div>
             </div>
             <p className="text-lg text-slate-500">No prompts found matching your criteria.</p>
          </div>
        )}

        {/* Load more trigger */}
        {hasMore && searchQuery === '' && selectedCategory === 'All' && (
          <div ref={ref} className="h-20 flex items-center justify-center mt-10">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GalleryGrid;
