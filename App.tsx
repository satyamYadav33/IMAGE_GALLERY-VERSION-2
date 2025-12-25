
import React, { Suspense, lazy } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GalleryGrid from './components/GalleryGrid';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Initialize TanStack Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-white dark:bg-dark selection:bg-primary selection:text-white">
        {/* Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main>
          {/* Hero Section - Initial Viewport */}
          <Hero />

          {/* Gallery Section - Infinite Masonry */}
          <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-darker">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <GalleryGrid />
          </Suspense>

          {/* About Section - Timeline & Stack */}
          <About />

          {/* Contact Section - Form & Socials */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Decorative Blobs (Background) */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 opacity-30">
          <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]"></div>
          <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px]"></div>
        </div>
      </div>
    </QueryClientProvider>
  );
};

export default App;
