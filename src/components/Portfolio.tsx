import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, ArrowRight, CornerDownRight } from 'lucide-react';
import { portfolioProjects } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ['ALL', 'Abaya Collections', 'Luxury Modestwear', 'Couture Designs', 'Production Projects', 'Fashion Development'];

  const filteredProjects = selectedCategory === 'ALL'
    ? portfolioProjects
    : portfolioProjects.filter(p => p.category === selectedCategory);

  return (
    <section id="portfolio" className="relative py-24 md:py-32 bg-[#FAF7F2] dark:bg-[#1A1A1A] overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold inline-block mb-3 font-semibold">
            Atelier Gallery
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-charcoal dark:text-luxury-ivory leading-tight uppercase tracking-tight">
            Featured Couture &amp; Projects
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold mx-auto mt-6" />
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 mb-16 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`relative px-4 py-2 text-[10px] sm:text-xs tracking-[0.2em] uppercase transition-all duration-300 rounded-sm cursor-pointer ${
                selectedCategory === cat
                  ? 'text-luxury-ivory bg-luxury-charcoal dark:text-luxury-charcoal dark:bg-luxury-ivory'
                  : 'text-luxury-charcoal/60 dark:text-luxury-ivory/60 hover:text-luxury-gold hover:bg-luxury-gold/5'
              }`}
            >
              {cat === 'ALL' ? 'ALL DESIGN' : cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Masonry / Editorial Column Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 pb-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="group relative cursor-pointer bg-luxury-ivory dark:bg-luxury-charcoal overflow-hidden border border-luxury-gold/10 hover:border-luxury-gold/50 transition-all duration-500 rounded-sm flex flex-col justify-between"
              >
                {/* Image Wrap */}
                <div className="relative aspect-[4/5] overflow-hidden w-full">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale-[10%] group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  {/* Glass Backdrop Zoom Overlay */}
                  <div className="absolute inset-0 bg-luxury-charcoal/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                    <div className="bg-luxury-ivory/80 dark:bg-luxury-charcoal/80 p-3 rounded-full text-luxury-gold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <ZoomIn size={18} />
                    </div>
                  </div>
                  {/* Category Top Stamp */}
                  <span className="absolute top-4 left-4 text-[9px] uppercase tracking-[0.25em] bg-luxury-ivory/90 dark:bg-luxury-charcoal/90 text-luxury-gold border border-luxury-gold/25 px-3 py-1.5 font-light">
                    {project.category}
                  </span>
                </div>

                {/* Content Block */}
                <div className="p-6 text-left flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-normal text-luxury-charcoal dark:text-luxury-ivory mb-2 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-xs text-luxury-charcoal/60 dark:text-luxury-ivory/60 font-light leading-relaxed tracking-wider line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-luxury-gold/10">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-luxury-gold/70">
                      Released: {project.year}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] italic font-serif text-luxury-gold flex items-center gap-1.5 group-hover:translate-x-1.5 transition-transform duration-300">
                      Explore Details <ArrowRight size={10} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Minimalist feedback if no projects loaded */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="font-serif italic text-luxury-gold/60">No custom designs cataloged in this classification.</p>
          </div>
        )}

        {/* Detail Overlay Modal */}
        <AnimatePresence>
          {activeProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dark Overlay backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
                className="absolute inset-0 bg-luxury-charcoal/70 backdrop-blur-md"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="relative bg-luxury-ivory dark:bg-luxury-charcoal w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm border border-luxury-gold/30 shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12"
              >
                {/* Close Button top-right */}
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 bg-luxury-ivory dark:bg-luxury-charcoal text-luxury-charcoal dark:text-luxury-ivory border border-luxury-gold/25 p-2 rounded-full hover:bg-luxury-gold hover:text-luxury-charcoal transition-colors z-20 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>

                {/* Left side: Premium Image Display */}
                <div className="md:col-span-6 relative aspect-[4/5] md:aspect-auto">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 text-left">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold bg-luxury-ivory/80 dark:bg-luxury-charcoal/80 px-3 py-1.5 border border-luxury-gold/25 font-light rounded-sm">
                      {activeProject.category}
                    </span>
                  </div>
                </div>

                {/* Right side: Editorial Content specifications */}
                <div className="md:col-span-6 p-6 sm:p-10 text-left flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-3xl font-light text-luxury-charcoal dark:text-luxury-ivory mb-2 tracking-tight">
                      {activeProject.title}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.2em] text-luxury-gold mb-6 font-medium">
                      TECHNICAL ASSIGNMENT &bull; {activeProject.year}
                    </p>
                    <p className="text-sm text-luxury-charcoal/70 dark:text-luxury-ivory/70 font-light leading-relaxed tracking-wider mb-8">
                      {activeProject.description}
                    </p>

                    <h4 className="font-serif text-sm uppercase tracking-[0.15em] text-luxury-gold border-b border-luxury-gold/15 pb-2 mb-4 flex items-center gap-1">
                      <CornerDownRight size={14} /> Design Specs &amp; Sourcing Details:
                    </h4>
                    <ul className="space-y-4">
                      {activeProject.details.map((detail, index) => (
                        <li key={index} className="flex gap-3 text-xs leading-relaxed tracking-wider text-luxury-charcoal/70 dark:text-luxury-ivory/70 font-light">
                          <span className="font-serif text-luxury-gold">I{index + 1}.</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-12 pt-6 border-t border-luxury-gold/15 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-luxury-charcoal/50 dark:text-luxury-ivory/50">Production Standard</p>
                      <p className="text-xs text-luxury-charcoal dark:text-luxury-ivory font-light font-sans tracking-wide">0% Fabric Waste Focus</p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveProject(null);
                        window.location.href = '#contact';
                      }}
                      className="text-xs uppercase tracking-[0.25em] text-luxury-gold font-light hover:underline cursor-pointer"
                    >
                      Inquire Collection &rarr;
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
