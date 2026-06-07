import { motion } from 'motion/react';
import { PenTool, Compass, Settings, CheckCircle2 } from 'lucide-react';
import { skillSet } from '../data';

export default function Skills() {
  const categories = [
    { name: 'Design', icon: <PenTool size={20} className="text-luxury-gold" />, desc: 'Creative mood-boarding, silhouette formulation, and couture styling.' },
    { name: 'Technical', icon: <Compass size={20} className="text-luxury-gold" />, desc: 'Precise pattern layouts, AutoCAD specs, and high-gauge textile physics.' },
    { name: 'Management', icon: <Settings size={20} className="text-luxury-gold" />, desc: 'Vendor synchronization, cost-balancing, and zero-defect output checks.' }
  ];

  return (
    <section id="skills" className="relative py-24 md:py-32 bg-luxury-ivory dark:bg-[#151515] overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-24">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold inline-block mb-3 font-semibold">
            TECHNICAL REPERTOIRE
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-charcoal dark:text-luxury-ivory leading-tight uppercase tracking-tight">
            Design &amp; Management Mastery
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold mx-auto mt-6" />
        </div>

        {/* Dynamic Bento Box Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {categories.map((category) => {
            const domainSkills = skillSet.filter(s => s.category === category.name);

            return (
              <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                key={category.name}
                className="p-6 md:p-8 bg-[#FAF7F2] dark:bg-[#1C1C1C] border border-luxury-gold/10 hover:border-luxury-gold/40 transition-all duration-300 rounded-sm shadow-sm hover:shadow-lg flex flex-col justify-between h-full group"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 bg-luxury-ivory dark:bg-luxury-charcoal border border-luxury-gold/20 rounded-sm">
                      {category.icon}
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-luxury-charcoal dark:text-luxury-ivory tracking-tight uppercase">
                      {category.name}
                    </h3>
                  </div>

                  {/* Subtext */}
                  <p className="text-xs text-luxury-charcoal/60 dark:text-luxury-ivory/60 font-light leading-relaxed tracking-wider mb-8">
                    {category.desc}
                  </p>

                  {/* Skills Progress Lines mapping */}
                  <div className="space-y-6">
                    {domainSkills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex items-center justify-between text-xs tracking-wider">
                          <span className="text-luxury-charcoal dark:text-luxury-ivory font-light">
                            {skill.name}
                          </span>
                          <span className="font-serif italic font-normal text-luxury-gold">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Outer track */}
                        <div className="w-full h-[3px] bg-luxury-charcoal/10 dark:bg-luxury-ivory/10 rounded-full overflow-hidden">
                          {/* Inner glow progress */}
                          <motion.div
                            whileInView={{ width: `${skill.level}%` }}
                            initial={{ width: '0%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full bg-gradient-to-r from-luxury-gold to-[#E2C08A] rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-luxury-gold/5 flex items-center gap-2.5 text-[10px] uppercase tracking-widest text-[#B38F58]/80">
                  <CheckCircle2 size={12} className="text-[#C7A26A]" /> Verified Industry Standard
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
