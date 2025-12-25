
import { ImageItem, Category } from '../types';

const categories: Category[] = ['Abstract', 'Realistic', 'Fantasy', 'Cyberpunk', 'Nature'];

const prompts = [
  "A bioluminescent forest with crystal-clear rivers flowing under ethereal violet skies, cinematic lighting, 8k",
  "Retro-futuristic city street, heavy rain, neon lights reflecting on puddles, cyberpunk aesthetic, vray render",
  "An ancient clockwork heart powered by stellar energy, intricate brass gears, steampunk mastery",
  "Minimalist portrait of an android dreaming, soft pastel colors, ethereal atmosphere, digital art",
  "Giant jellyfish floating through a desert landscape at sunset, surrealism, high contrast",
  "Architectural masterpiece of a library carved into a mountain cliff, grand scale, moody lighting",
  "A cosmic weaver creating galaxies from threads of light, nebula background, epic scale",
  "Close up of a dragon's eye reflecting a burning kingdom, hyper-realistic, macro photography",
  "Isometric floating island with a peaceful Zen garden, stylized 3d, vibrant colors",
  "Quantum particles dancing in a void, abstract visualization, chaotic beauty, digital masterpiece"
];

export const generateMockImages = (count: number): ImageItem[] => {
  return Array.from({ length: count }).map((_, i) => {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const prompt = prompts[Math.floor(Math.random() * prompts.length)];
    const id = (i + 1).toString();
    // Using high quality picsum/unsplash endpoints with varying aspect ratios for masonry
    const width = 800;
    const height = Math.floor(Math.random() * 400) + 600; // Random heights for masonry effect
    
    return {
      id,
      // Fix: id is a string; use the numeric value (i + 1) for arithmetic operations to avoid TS error.
      src: `https://picsum.photos/seed/${(i + 1) * 7}/${width}/${height}`,
      prompt,
      category,
      date: new Date(Date.now() - Math.random() * 10000000000).toISOString().split('T')[0],
      likes: Math.floor(Math.random() * 500),
      author: "PromptArtist",
      dimensions: `${width}x${height}`
    };
  });
};

export const MOCK_IMAGES = generateMockImages(60);
