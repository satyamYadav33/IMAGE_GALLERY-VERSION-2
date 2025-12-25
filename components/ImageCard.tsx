
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Download, Share2, Maximize2 } from 'lucide-react';
import { ImageItem } from '../types';

interface ImageCardProps {
  image: ImageItem;
  index: number;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleDownload = () => {
    // Simulated download logic
    const link = document.createElement('a');
    link.href = image.src;
    link.download = `PromptVision-${image.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 10) * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative mb-5 group overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800"
    >
      <img
        src={image.src}
        alt={image.prompt}
        loading="lazy"
        className={`w-full h-auto transition-transform duration-700 ease-out ${isHovered ? 'scale-110 blur-[2px]' : 'scale-100 blur-0'}`}
      />

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent p-6 flex flex-col justify-end"
          >
            <div className="flex gap-2 absolute top-4 right-4">
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2.5 rounded-xl glass transition-colors ${isLiked ? 'text-red-500 bg-red-500/10' : 'text-white hover:bg-white/20'}`}
              >
                <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
              </button>
              <button 
                onClick={handleDownload}
                className="p-2.5 rounded-xl glass text-white hover:bg-white/20 transition-colors"
              >
                <Download size={18} />
              </button>
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="space-y-3"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/20 px-2 py-0.5 rounded">
                {image.category}
              </span>
              <p className="text-sm text-white font-medium line-clamp-3 leading-relaxed">
                "{image.prompt}"
              </p>
              
              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-slate-300 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-slate-500 border border-white/20"></div>
                  <span>{image.author}</span>
                </div>
                <span>{image.date}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ImageCard;
