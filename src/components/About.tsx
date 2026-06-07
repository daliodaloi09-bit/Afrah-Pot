import { motion } from 'motion/react';
import { Award, Compass, Search, Landmark } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Award className="text-luxury-gold" size={24} />,
      title: '8+ Years Experience',
      desc: 'Formulating exquisite collections from inception to retail checkout across Middle Eastern pipelines.',
    },
    {
      icon: <Landmark className="text-luxury-gold" size={24} />,
      title: 'UAE & KSA Focus',
      desc: 'Expertly tailored creations aligned deep with premium modest preferences in Dubai and Riyadh.',
    },
    {
      icon: <Compass className="text-luxury-gold" size={24} />,
      title: 'Modestwear Specialist',
      desc: 'Blending premium drapes, high-gauge crêpes, and contemporary lines with traditional boundaries.',
    },
    {
      icon: <Search className="text-luxury-gold" size={24} />,
      title: 'Production Expert',
      desc: 'Sourcing high-level textiles, reducing fabric wastes via nesting layout codes, and guaranteeing zero faults.',
    },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 bg-luxury-ivory dark:bg-[#151515] overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Editorial Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold inline-block mb-3 font-semibold">
            Elegant Foundations
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-charcoal dark:text-luxury-ivory leading-tight uppercase tracking-tight">
            About the Master Designer
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Artistic Background Overlays */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Soft decorative background block */}
            <div className="absolute inset-x-4 inset-y-8 bg-luxury-beige/25 dark:bg-luxury-charcoal/30 -rotate-2 rounded-sm" />

            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative w-full aspect-[4/5] max-w-[340px] md:max-w-[380px] rounded-sm overflow-hidden z-10 border border-luxury-gold/20 shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80"
                alt="Afrah Mohamed Abdella - Sketchwork Atelier"
                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-luxury-gold/5 pointer-events-none" />
            </motion.div>

            {/* Float Stat Badge */}
            <motion.div
              whileInView={{ scale: [0.9, 1], opacity: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-6 right-2 md:-right-4 bg-luxury-charcoal text-luxury-ivory border border-luxury-gold/40 p-6 z-20 shadow-xl rounded-sm"
            >
              <p className="font-serif text-4xl text-luxury-gold font-light leading-none">8+</p>
              <p className="text-[9px] uppercase tracking-[0.2em] font-light text-luxury-ivory/70 mt-2">
                Years of Master Craft
              </p>
            </motion.div>
          </div>

          {/* Right Column: Bio Prose & Highlight Cards */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              whileInView={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="font-serif text-2xl font-light mb-6 text-luxury-charcoal dark:text-luxury-ivory">
                Affinity for modest drapes, structured by engineering-level production rigor.
              </h3>
              <p className="text-sm text-luxury-charcoal/70 dark:text-luxury-ivory/70 font-light leading-relaxed tracking-wider mb-8">
                Afrah Mohamed Abdella is an accomplished Fashion Designer and Production Manager whose career charts high performance within elite Middle Eastern fashion circles. Specializing in luxury abayas, modest silhouettes, and haute couture, Afrah merges the delicate nuance of designer draping with high-precision manufacturing control.
              </p>
              <p className="text-sm text-luxury-charcoal/70 dark:text-luxury-ivory/70 font-light leading-relaxed tracking-wider mb-12">
                With deep expertise spanning UAE and KSA retail landscapes, she handles every dimension of creative execution—from sketching conceptual structures to designing detailed tech packs, sourcing premium textiles, organizing atelier workflows, and enforcing immaculate final quality metrics.
              </p>
            </motion.div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 15 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  key={item.title}
                  className="p-5 border-l-2 border-luxury-gold bg-white dark:bg-luxury-charcoal/40 hover:bg-luxury-beige/10 dark:hover:bg-luxury-charcoal/80 transition-all duration-300 rounded-r-sm shadow-sm"
                >
                  <div className="mb-3">{item.icon}</div>
                  <h4 className="font-serif text-lg font-bold mb-1 text-luxury-charcoal dark:text-luxury-ivory tracking-wide">
                    {item.title}
                  </h4>
                  <p className="text-xs text-luxury-charcoal/60 dark:text-luxury-ivory/60 font-light leading-relaxed tracking-wider">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
