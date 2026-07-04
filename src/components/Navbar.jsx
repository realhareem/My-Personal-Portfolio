import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll'; // Import this
import { Icons } from './Icons';

const Navbar = ({ setIsCVOpen, isMenuOpen, setIsMenuOpen }) => {
  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[5000] px-4 md:px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between backdrop-blur-xl bg-white/70 border-4 border-white px-8 py-4 rounded-[3rem] shadow-xl">
          <div className="text-2xl font-black text-[#FF9A86] tracking-tighter italic">
            FATIMA<span className="text-[#FFB399]">.</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex gap-10 items-center font-black text-xs uppercase tracking-widest cursor-pointer">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <Link 
                key={item} 
                to={item.toLowerCase()} 
                smooth={true} 
                duration={800} 
                offset={-100}
                className="hover:text-[#FF9A86] transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCVOpen(true)}
              className="bg-[#FF9A86] text-white px-6 py-2.5 rounded-full hover:bg-[#FFB399] transition-all shadow-lg flex items-center gap-2 font-black text-[10px] uppercase tracking-wider"
            >
              View CV
            </button>
            <button className="lg:hidden p-2 text-[#FF9A86]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
               <Icons.Menu />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 z-[4999] bg-[#FFF0BE] flex flex-col items-center justify-center gap-10 lg:hidden"
          >
            <button className="absolute top-10 right-10 p-4" onClick={() => setIsMenuOpen(false)}><Icons.X /></button>
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <Link 
                key={item} 
                to={item.toLowerCase()} 
                smooth={true} 
                duration={800} 
                onClick={() => setIsMenuOpen(false)} 
                className="text-4xl font-black hover:text-[#FF9A86] cursor-pointer"
              >
                {item}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;