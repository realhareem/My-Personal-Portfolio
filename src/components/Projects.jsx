import React from 'react';
import { Icons } from './Icons';

const PROJECTS = [
  {
    id: 1,
    title: "AI Productivity Admin Dashboard",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400",
    description: "Professional-grade admin dashboard with integrated analytics charts and a functional Kanban board.",
    live: "https://ai-dashboard-project-gamma.vercel.app"
  },
  {
    id: 2,
    title: "GlowCart E-Commerce",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=400",
    description: "Luxury cosmetics and fashion store for men and women, featuring a seamless wishlist system.",
    live: "https://e-comerce-store-xi.vercel.app"
  },
  {
    id: 3,
    title: "GlowSkin Aesthetics",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400",
    description: "A minimalist luxury skincare landing page featuring smooth scroll reveals and feminine aesthetics.",
    live: "https://cosmetics-project-omega.vercel.app"
  },
  {
    id: 4,
    title: "Ice Cream Website",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=400",
    description: "Interactive and delightful ice cream storefront with smooth animations and responsive layout.",
    live: "https://ice-cream-gamma-six.vercel.app"
  },
  {
    id: 5,
    title: "AI Resume Builder",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=400",
    description: "Intelligent application that helps users build professional resumes with ease.",
    live: "https://ai-resume-sigma-nine.vercel.app"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-white/40">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black mb-16 text-center italic">Projects.</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id} className="bg-white rounded-[2rem] overflow-hidden border-[4px] border-white shadow-lg hover:scale-[1.02] transition-all flex flex-col h-full">
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-black mb-2">{project.title}</h3>
                <p className="text-[#8C6B61] mb-6 font-bold text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>
                <div className="mt-auto">
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full flex justify-center items-center gap-2 p-3 bg-[#FFF0BE] rounded-xl text-[#FF9A86] font-black hover:bg-[#FF9A86] hover:text-white transition-all"
                  >
                    <Icons.Globe /> View Project
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;