import React from 'react';
import { motion } from 'framer-motion';
import { Icons } from './Icons';

const SKILLS = [
  { name: "React 19 & Vite", level: 95, desc: "Modern Hooks, Performance" },
  { name: "Tailwind CSS", level: 92, desc: "Utility-first Responsive UI" },
  { name: "JavaScript & DOM", level: 90, desc: "Logic & Interaction" },
  { name: "Bootstrap", level: 85, desc: "Responsive Framework" },
  { name: "Version Control", level: 94, desc: "GitHub & Workflow" },
  { name: "Deployment", level: 92, desc: "Vercel & Optimization" },
  { name: "Problem Solving", level: 88, desc: "Analytical Logic" },
  { name: "HTML5 & CSS3", level: 98, desc: "Layouts & Animations" }
];

const Skills = () => {
  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl font-black mb-20 text-center italic">Tech Stack.</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SKILLS.map((skill, idx) => (
            <div key={idx} className="p-10 bg-white rounded-[3.5rem] shadow-xl border-4 border-white hover:border-[#FFD6A6] transition-all group">
              <div className="mb-6 text-[#FF9A86] group-hover:scale-110 transition-transform"><Icons.Code /></div>
              <h3 className="text-xl font-black mb-2">{skill.name}</h3>
              <p className="text-sm text-[#8C6B61] font-bold mb-8">{skill.desc}</p>
              <div className="h-3 w-full bg-[#FFF0BE] rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }}
                  className="h-full bg-[#FF9A86]" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;