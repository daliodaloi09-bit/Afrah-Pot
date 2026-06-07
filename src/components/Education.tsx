import { motion } from 'motion/react';
import { GraduationCap, Landmark, Award } from 'lucide-react';

export default function Education() {
  const degrees = [
    {
      degree: 'Associate Degree in Apparel Fashion Design & Technology',
      school: 'Box Hill Institute',
      focus: 'High Technical Drape Engineering, CAD Specifications, Pattern Grading, Garment Metallurgy & Textiles.',
      accent: 'TECHNICAL HIGHLIGHT',
      year: 'Graduated'
    },
    {
      degree: 'BBA in Business Administration',
      school: 'Sikkim Manipal University',
      focus: 'Organizational Leadership, Supply Chain Logistics, Vendor Negotiations, Global Retail Operations.',
      accent: 'MANAGEMENT CORE',
      year: 'Graduated'
    }
  ];

  return (
    <section className="relative py-24 md:py-32 bg-luxury-ivory dark:bg-luxury-charcoal overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold inline-block mb-3 font-semibold">
            ACADEMIC CREDENTIALS
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-charcoal dark:text-luxury-ivory leading-tight uppercase tracking-tight">
            Education &amp; Foundations
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold mx-auto mt-6" />
        </div>

        {/* Dual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {degrees.map((deg, index) => (
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 25 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              key={deg.degree}
              className="relative p-8 md:p-10 bg-[#FAF7F2] dark:bg-[#1C1C1C] border border-luxury-gold/15 hover:border-luxury-gold/50 transition-all duration-300 rounded-sm hover:-translate-y-1"
            >
              {/* Top Accent Stamp */}
              <span className="absolute top-6 right-6 text-[8px] uppercase tracking-widest text-luxury-gold bg-luxury-gold/10 px-2.5 py-1 font-medium font-sans border border-luxury-gold/20">
                {deg.accent}
              </span>

              {/* Icon */}
              <div className="mb-6 text-luxury-gold p-3 bg-luxury-ivory dark:bg-luxury-charcoal border border-luxury-gold/15 rounded-sm inline-block">
                {index === 0 ? <Award size={24} /> : <GraduationCap size={24} />}
              </div>

              {/* Institution Name */}
              <p className="font-serif italic text-base text-luxury-gold mb-2 flex items-center gap-2">
                <Landmark size={14} /> {deg.school}
              </p>

              {/* Degree Title */}
              <h3 className="font-serif text-xl font-bold text-luxury-charcoal dark:text-luxury-ivory mb-4 leading-snug uppercase tracking-tight">
                {deg.degree}
              </h3>

              {/* Descriptive Core Focus */}
              <p className="text-xs text-luxury-charcoal/70 dark:text-luxury-ivory/70 font-light leading-relaxed tracking-wider mb-6">
                {deg.focus}
              </p>

              {/* Completion Date */}
              <div className="pt-4 border-t border-luxury-gold/10 text-[9px] uppercase tracking-widest text-luxury-charcoal/50 dark:text-luxury-ivory/50">
                Academic Program Complete &bull; {deg.year}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
