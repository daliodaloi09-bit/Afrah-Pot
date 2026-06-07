import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { timelineEvents } from '../data';

export default function Timeline() {
  return (
    <section id="experience" className="relative py-24 md:py-32 bg-luxury-ivory dark:bg-luxury-charcoal overflow-hidden transition-colors duration-500">
      {/* Decorative luxury vector lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="10%" y1="0" x2="10%" y2="100%" stroke="#C7A26A" strokeWidth="1" />
          <line x1="90%" y1="0" x2="90%" y2="100%" stroke="#C7A26A" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold inline-block mb-3 font-semibold">
            Chronology of Mastery
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-charcoal dark:text-luxury-ivory leading-tight uppercase tracking-tight">
            Professional Timeline
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold mx-auto mt-6" />
        </div>

        {/* Timeline Vector Structure */}
        <div className="relative mt-12 max-w-5xl mx-auto">
          {/* Vertical central path (Desktop only) */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-[0.5px] w-[1px] bg-luxury-gold/25 hidden lg:block" />

          {/* Timeline Cards */}
          <div className="space-y-12 lg:space-y-20">
            {timelineEvents.map((event, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={event.id}
                  className={`flex flex-col lg:flex-row items-stretch justify-start lg:justify-between relative ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Dot (Desktop) */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-8 w-3 h-3 rounded-full bg-luxury-gold border-4 border-luxury-ivory dark:border-luxury-charcoal z-20 hidden lg:block shadow-sm" />

                  {/* Left Column: Outer Grid block for desktop symmetry */}
                  <div className="w-full lg:w-[45%] flex flex-col justify-start text-left">
                    <motion.div
                      whileInView={{ opacity: 1, x: 0 }}
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="p-6 md:p-8 bg-[#FAF7F2] dark:bg-[#1A1A1A] border-l-2 border-luxury-gold dark:border-luxury-gold/30 rounded-r-md shadow-md lg:shadow-xl relative hover:border-luxury-gold transition-colors duration-300"
                    >
                      {/* Sub-label showing period for mobile */}
                      <div className="flex flex-wrap items-center gap-3 text-xs tracking-wider font-light text-luxury-gold mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} /> {event.period}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold/30" />
                        <span className="flex items-center gap-1 text-luxury-charcoal/60 dark:text-luxury-ivory/60">
                          <MapPin size={12} /> {event.location}
                        </span>
                      </div>

                      {/* Event Title */}
                      <h3 className="font-serif text-xl md:text-2xl font-normal text-luxury-charcoal dark:text-luxury-ivory mb-1">
                        {event.title}
                      </h3>

                      {/* Studio Institution */}
                      <p className="font-serif italic text-sm text-luxury-gold mb-6">
                        {event.institution}
                      </p>

                      {/* Detail points */}
                      <ul className="space-y-3.5">
                        {event.description.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs text-luxury-charcoal/70 dark:text-luxury-ivory/70 font-light leading-relaxed tracking-wider"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold shrink-0 mt-1.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Empty divider block for desktop visual spacing */}
                  <div className="hidden lg:block w-[45%]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
