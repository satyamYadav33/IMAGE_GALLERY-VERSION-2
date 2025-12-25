
import React from 'react';
import { Camera, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="py-12 bg-white dark:bg-dark border-t dark:border-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
              <Camera size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Prompt<span className="text-primary">Vision</span>
            </span>
          </div>

          <div className="flex gap-8">
            <a href="#gallery" className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">Gallery</a>
            <a href="#about" className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">About</a>
            <a href="#contact" className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">Contact</a>
          </div>

          <button 
            onClick={scrollToTop}
            className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-primary transition-colors"
          >
            <ArrowUp size={20} />
          </button>
        </div>

        <div className="pt-8 border-t dark:border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© 2024 PromptVision. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
