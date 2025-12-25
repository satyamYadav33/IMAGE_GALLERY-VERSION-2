
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Github, Linkedin, Instagram, Twitter } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-darker">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Start a Collaboration</h2>
            <p className="text-slate-500 dark:text-slate-400">Need specific visual assets or creative consultation? Let's connect.</p>
          </div>

          <div className="grid md:grid-cols-5 gap-12">
            <div className="md:col-span-2 space-y-8">
              <div className="p-8 rounded-3xl bg-primary text-white shadow-2xl shadow-primary/30">
                <h3 className="text-2xl font-bold mb-4">Contact Info</h3>
                <p className="opacity-80 mb-8 leading-relaxed">Reach out directly for custom prompt sets or licensing inquiries.</p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <Mail size={18} />
                    </div>
                    <span>hello@promptvision.ai</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                {[
                  { icon: <Github />, label: "GitHub" },
                  { icon: <Linkedin />, label: "LinkedIn" },
                  { icon: <Twitter />, label: "Twitter" },
                  { icon: <Instagram />, label: "Instagram" }
                ].map((social, i) => (
                  <button key={i} className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary hover:border-primary transition-all">
                    {social.icon}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 px-6 outline-none focus:border-primary transition-colors text-slate-900 dark:text-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 px-6 outline-none focus:border-primary transition-colors text-slate-900 dark:text-white"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 ml-1">Message</label>
                  <textarea 
                    rows={6}
                    className="w-full bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 px-6 outline-none focus:border-primary transition-colors text-slate-900 dark:text-white resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
