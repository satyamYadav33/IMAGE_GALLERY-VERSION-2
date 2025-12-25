
import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Layers, Globe } from 'lucide-react';

const About: React.FC = () => {
  const steps = [
    {
      year: "2021",
      title: "Inception",
      description: "Discovered the potential of latent space and started experimenting with early GAN models."
    },
    {
      year: "2022",
      title: "The Prompt Era",
      description: "Mastered the art of linguistics in Midjourney and Stable Diffusion v1.5."
    },
    {
      year: "2023",
      title: "Advanced Craft",
      description: "Focused on architectural and photorealistic rendering using ControlNet and custom LoRAs."
    },
    {
      year: "2024",
      title: "Beyond Visuals",
      description: "Integrating LLMs to automate prompt engineering for consistent narrative series."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-dark">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">The Journey Through <br/><span className="text-primary">Latent Space</span></h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              I am a digital architect specializing in the alchemy of words and pixels. My work explores the thin line between artificial logic and human emotion, translating abstract concepts into vivid visual realities.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <Cpu className="text-primary" />, label: "Engine", val: "NVIDIA RTX 4090" },
                { icon: <Layers className="text-primary" />, label: "Stacks", val: "SDXL, MJv6" },
                { icon: <Zap className="text-primary" />, label: "Speeds", val: "10s / gen" },
                { icon: <Globe className="text-primary" />, label: "Global", val: "15k+ Arts" },
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                  {item.icon}
                  <p className="text-xs text-slate-400 uppercase tracking-wider mt-2 font-bold">{item.label}</p>
                  <p className="text-slate-900 dark:text-white font-semibold">{item.val}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-12 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-12"
              >
                <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-white dark:bg-dark border-4 border-primary z-10"></div>
                <span className="text-sm font-bold text-primary mb-1 block">{step.year}</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
