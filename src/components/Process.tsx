import { motion } from 'motion/react';
import { Search, PenTool, FileText, Layers, Settings, ShieldCheck, ArrowRight } from 'lucide-react';
import { processSteps } from '../data';

export default function Process() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Search': return <Search size={22} className="text-luxury-gold" />;
      case 'PenTool': return <PenTool size={22} className="text-luxury-gold" />;
      case 'FileText': return <FileText size={22} className="text-luxury-gold" />;
      case 'Layers': return <Layers size={22} className="text-luxury-gold" />;
      case 'Settings': return <Settings size={22} className="text-luxury-gold" />;
      case 'ShieldCheck': return <ShieldCheck size={22} className="text-luxury-gold" />;
      default: return <PenTool size={22} className="text-luxury-gold" />;
    }
  };

  return (
    <section id="process" className="relative py-24 md:py-32 bg-[#FAF7F2] dark:bg-[#1A1A1A] overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold inline-block mb-3 font-semibold">
            WORKFLOW SYNERGY
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-charcoal dark:text-luxury-ivory leading-tight uppercase tracking-tight">
            The Atelier Production Process
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold mx-auto mt-6" />
        </div>

        {/* Horizontal Connector Line (desktop) */}
        <div className="hidden lg:block absolute left-[15%] right-[15%] top-[57%] h-[1px] bg-luxury-gold/25 z-0" />

        {/* Steps Card Deck */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-4 relative z-10">
          {processSteps.map((step, index) => (
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
              key={step.step}
              className="p-5 bg-luxury-ivory dark:bg-luxury-charcoal border border-luxury-gold/10 hover:border-luxury-gold/50 transition-all duration-300 rounded-sm shadow-sm hover:shadow-lg flex flex-col justify-between text-left group min-h-[220px]"
            >
              <div>
                {/* Step Index Stamp */}
                <span className="font-serif italic text-4xl text-luxury-gold/20 group-hover:text-luxury-gold/40 transition-colors duration-300 font-normal">
                  {step.step}
                </span>

                {/* Icon Wrapper */}
                <div className="my-4 inline-block p-2.5 bg-[#FAF7F2] dark:bg-[#1A1A1A] border border-luxury-gold/15 rounded-sm">
                  {getIcon(step.iconName)}
                </div>

                {/* Step Title */}
                <h3 className="font-serif text-base font-bold text-luxury-charcoal dark:text-luxury-ivory mt-2 mb-2 leading-snug uppercase tracking-wider">
                  {step.title}
                </h3>
              </div>

              <div>
                {/* Step Description */}
                <p className="text-[11px] text-luxury-charcoal/65 dark:text-luxury-ivory/65 font-light leading-relaxed tracking-wider mb-2">
                  {step.description}
                </p>

                {/* Arrow hint (except last) */}
                {index < 5 && (
                  <div className="flex justify-end text-luxury-gold/20 group-hover:text-luxury-gold/60 transition-colors duration-300">
                    <ArrowRight size={14} className="hidden lg:block" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
