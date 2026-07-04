import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import './App.css';

// Import Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CVModal from './components/CVModal';
import { Icons } from './components/Icons';

export default function App() {
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#FFF0BE] text-[#4A342E] selection:bg-[#FFD6A6] selection:text-[#4A342E] min-h-screen font-sans overflow-x-hidden">
      
      <motion.div className="fixed top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#FF9A86] to-[#FFB399] origin-left z-[10001]" style={{ scaleX }} />

      <AnimatePresence>
        {isCVOpen && <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />}
      </AnimatePresence>

      <Navbar setIsCVOpen={setIsCVOpen} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main>
        <Hero />
        
        {/* About Section */}
        <section id="about" className="py-20 px-6 bg-white/40">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Visual Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="h-64 bg-[#FF9A86] rounded-[3rem] flex flex-col items-center justify-center p-6 text-white text-center">
                  <span className="text-4xl font-black">100%</span>
                  <span className="text-xs font-bold uppercase tracking-widest mt-2">Passion</span>
                </div>
                <div className="h-40 bg-[#FFD6A6] rounded-[3rem] flex flex-col items-center justify-center p-6 text-[#8C6B61] text-center">
                  <span className="text-2xl font-black">Fast</span>
                  <span className="text-xs font-bold uppercase tracking-widest mt-1">Learner</span>
                </div>
              </div>
              <div className="pt-12 space-y-6">
                <div className="h-40 bg-[#FFB399] rounded-[3rem] flex flex-col items-center justify-center p-6 text-white text-center">
                  <span className="text-2xl font-black">Creative</span>
                  <span className="text-xs font-bold uppercase tracking-widest mt-1">UI/UX</span>
                </div>
                <div className="h-64 bg-white border-4 border-[#FFD6A6] rounded-[3rem] flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-5xl font-black text-[#FF9A86]">1+</span>
                  <span className="text-xs font-black uppercase mt-2">Year Exp</span>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div>
              <h2 className="text-6xl font-black mb-10 leading-tight">Modern <span className="text-[#FFB399]">Frontend.</span></h2>
              <p className="text-[#8C6B61] text-lg leading-relaxed mb-8 font-bold">
                I am a Frontend Developer with specialized experience in React 19. My workflow involves Vite for speed and Tailwind for precision styling to create luxury, futuristic user interfaces.
              </p>
              
              {/* 4 Cards Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD6A6]">
                  <h4 className="font-black text-[#FF9A86]">5+ Projects</h4>
                  <p className="text-[10px] font-medium opacity-70">Deployed Apps</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD6A6]">
                  <h4 className="font-black text-[#FF9A86]">React 19</h4>
                  <p className="text-[10px] font-medium opacity-70">Latest Tech</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD6A6]">
                  <h4 className="font-black text-[#FF9A86]">Responsive</h4>
                  <p className="text-[10px] font-medium opacity-70">Mobile-First</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD6A6]">
                  <h4 className="font-black text-[#FF9A86]">Performance</h4>
                  <p className="text-[10px] font-medium opacity-70">Vite Optimized</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD6A6]">
                  <h4 className="font-black text-[#FF9A86]">Deployment</h4>
                  <p className="text-[10px] font-medium opacity-70">Vercel</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD6A6]">
                  <h4 className="font-black text-[#FF9A86]">Clean Code</h4>
                  <p className="text-[10px] font-medium opacity-70">GitHub</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Skills />
        <Projects />
        <Contact />
      </main>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-[999] w-12 h-12 bg-[#FF9A86] text-white rounded-full shadow-2xl flex items-center justify-center hover:-translate-y-2 transition-all border-4 border-white"
          >
            <Icons.ArrowUp />
          </motion.button>
        )}
      </AnimatePresence>

      <footer className="py-16 text-center bg-white border-t-8 border-[#FFF0BE]">
          <div className="text-3xl font-black text-[#FF9A86] mb-2 italic">FATIMA.</div>
          <p className="text-[#8C6B61] text-[10px] font-black uppercase tracking-[0.3em] mb-8">Built with React 19 & Tailwind CSS</p>
          <div className="flex justify-center gap-6">
             <a href="https://www.linkedin.com/in/fatima-shafiq-b3857141b/" className="text-[#FF9A86] hover:scale-125 transition-transform"><Icons.Linkedin /></a>
             <a href="https://github.com/realhareem" className="text-[#FF9A86] hover:scale-125 transition-transform"><Icons.Github /></a>
          </div>
      </footer>
    </div>
  );
}