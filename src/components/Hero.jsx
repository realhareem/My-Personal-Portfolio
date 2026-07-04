import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import fatimaPic from '../assets/fatima.png'; // 👈 ye line add ki

const Hero = () => {
  const fullText =
    "Passionate Frontend Developer specialized in building responsive, dynamic, and user-centric web applications using React 19, Vite, and Tailwind CSS, Figma, UX & UI design, Framer Motion.";

  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    if (!isDeleting && displayText.length < fullText.length) {
      timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      }, 80);
    } else if (!isDeleting && displayText.length === fullText.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2500);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length - 1));
      }, 40);
    } else if (isDeleting && displayText.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, 800);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, fullText]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-32">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="mb-10 relative">
          <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-[8px] border-white shadow-2xl relative z-10 mx-auto">
            <img 
              src={fatimaPic} 
              alt="Fatima Shafiq"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-[#FF9A86] blur-[60px] opacity-20 rounded-full scale-125 -z-10" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white border-2 border-[#FFD6A6] text-[#FF9A86] text-xs font-black mb-8 uppercase tracking-[0.2em]">
            Frontend Developer
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.85] tracking-tighter italic">
            Fatima <span className="text-[#FFB399]">Shafiq.</span>
          </h1>
          <p className="text-[#8C6B61] text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-bold italic min-h-[6rem]">
            {displayText}
            <span className="animate-pulse">|</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;