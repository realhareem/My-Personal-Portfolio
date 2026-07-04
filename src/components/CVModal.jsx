import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icons } from './Icons';

const CVModal = ({ isOpen, onClose }) => {
  const [downloadNotif, setDownloadNotif] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setDownloadNotif(true);
    setTimeout(() => {
      setDownloadNotif(false);
    }, 3000);
  };
  
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md"
    >
      <AnimatePresence>
        {downloadNotif && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="fixed top-10 bg-[#FF9A86] text-white px-8 py-4 rounded-2xl shadow-2xl z-[10001] font-black"
          >
            CV Downloaded Successfully! ✨
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }}
        className="bg-[#FFF0BE] w-full max-w-4xl h-[85vh] rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col border-8 border-white"
      >
        <div className="p-6 border-b border-[#FFD6A6] flex justify-between items-center bg-white/50">
          <h3 className="text-2xl font-black text-[#FF9A86]">Fatima's Professional CV</h3>
          <button onClick={onClose} className="p-2 hover:bg-[#FFD6A6] rounded-full transition-colors">
            <Icons.X />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 md:p-12 text-[#4A342E]">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-black mb-2 uppercase">Fatima Shafiq</h1>
              <p className="text-[#FF9A86] text-xl font-bold tracking-widest uppercase italic">Frontend Developer</p>
              <div className="flex flex-col md:flex-row justify-center gap-2 md:gap-4 mt-4 text-sm font-bold opacity-70">
                <span>📞 03261554359</span>
                <span className="hidden md:inline">•</span>
                <span>📍 City: Lahore</span>
                <span className="hidden md:inline">•</span>
                <span>📧 hareemfatima.0504@gmail.com</span>
              </div>
            </div>

            <div className="space-y-12">
              <section>
                <h2 className="text-2xl font-black border-b-2 border-[#FFD6A6] pb-2 mb-4 italic text-[#FF9A86]">Summary</h2>
                <p className="font-medium leading-relaxed">
                  Detail-oriented Frontend Developer with expertise in modern web technologies including HTML5, CSS3, JavaScript (ES6+), and React.js. 
                  Experienced in building responsive, dynamic, and user-centric applications using Bootstrap and Tailwind CSS,figma,UX & UI design, framer motions.
                  Strong understanding of DOM manipulation and a passion for delivering high-quality web experiences.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black border-b-2 border-[#FFD6A6] pb-2 mb-4 italic text-[#FF9A86]">Experience</h2>
                <div className="p-6 bg-white/50 rounded-3xl border-2 border-white">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-bold uppercase">Frontend Developer</h4>
                    <span className="text-xs font-black bg-[#FFD6A6] px-3 py-1 rounded-full uppercase">1+ Year</span>
                  </div>
                  <ul className="list-disc list-inside space-y-2 font-medium text-sm">
                    <li>Built multiple frontend projects using HTML, CSS, JavaScript, Tailwind, DOM, and React Vite.</li>
                    <li>Developed responsive layouts using Bootstrap and Tailwind CSS.</li>
                    <li>Created interactive web apps using React.js.</li>
                    <li>Figma, UX & UI design, framer motions</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-black border-b-2 border-[#FFD6A6] pb-2 mb-4 italic text-[#FF9A86]">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {['HTML5, CSS3, JavaScript (ES6+)', 'React.js (React 19)', 'Front-End Web Development', 'Tailwind CSS', 'DOM Manipulation', 'Responsive Web Design', 'Figma', 'UX & UI', 'Framer motions'].map(skill => (
                    <span key={skill} className="px-4 py-1.5 bg-white rounded-full text-xs font-black border-2 border-[#FFD6A6]">{skill}</span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>

        <div className="p-8 bg-white/80 flex justify-center border-t border-[#FFD6A6]">
          <a href="/Fatima_Shafiq_CV.pdf" download="Fatima_Shafiq_CV.pdf" onClick={handleDownload} className="px-10 py-4 bg-[#FF9A86] text-white rounded-full font-black flex items-center gap-3 transition-all shadow-xl hover:scale-105 active:scale-95">
            <Icons.Download /> Download PDF
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CVModal;