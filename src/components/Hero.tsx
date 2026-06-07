import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden px-6 md:px-12 bg-luxury-ivory dark:bg-luxury-charcoal transition-colors duration-500">
      {/* Background Subtle Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[10%] left-[5%] w-[800px] h-[800px] rounded-full bg-luxury-beige/30 dark:bg-luxury-gold/5 blur-3xl" />
        <div className="absolute bottom-[5%] right-[2%] w-[500px] h-[500px] rounded-full bg-luxury-gold/10 blur-3xl" />
      </div>

      {/* Floating Sparkles Detail */}
      <div className="absolute top-1/4 right-10 pointer-events-none text-luxury-gold/40 animate-pulse hidden md:block">
        <Sparkles size={24} />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 py-12">
        {/* Left Side: Editorial Typography & Copy */}
        <div className="lg:col-span-7 flex flex-col items-start justify-center text-left">
          {/* Subtle Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-[1px] bg-luxury-gold" />
            <span className="text-xs uppercase tracking-[0.4em] font-medium text-luxury-gold">
              Haute Couture &amp; Production Management
            </span>
          </motion.div>

          {/* Designer Masterpiece Title */}
          <div className="overflow-hidden mb-8 w-full">
            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[110px] font-bold leading-[0.85] tracking-tighter text-luxury-charcoal dark:text-luxury-ivory flex flex-col gap-1 text-left"
            >
              <span>Afrah</span>
              <span className="sm:ml-12 md:ml-16 text-luxury-gold italic">Mohamed</span>
              <span className="sm:ml-4">Abdella</span>
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-lg text-luxury-charcoal/70 dark:text-luxury-ivory/70 max-w-xl font-light leading-relaxed tracking-wider mb-10"
          >
            A high-end designer crafting luxury modestwear, master abayas, and couture silhouettes, coupled with modern production methodologies to scale upscale fashion houses across UAE and KSA markets.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#portfolio"
              className="group relative inline-flex items-center justify-center bg-luxury-charcoal dark:bg-luxury-ivory text-luxury-ivory dark:text-luxury-charcoal px-8 py-4 text-xs tracking-[0.3em] uppercase overflow-hidden transition-all duration-300 border border-luxury-charcoal dark:border-luxury-ivory"
            >
              <span className="absolute inset-0 w-0 bg-luxury-gold transition-all duration-300 ease-out group-hover:w-full" />
              <span className="relative z-10 flex items-center gap-2 font-medium group-hover:text-luxury-charcoal">
                View Portfolio <ArrowRight size={14} />
              </span>
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center justify-center border border-luxury-charcoal/30 dark:border-luxury-ivory/30 px-8 py-4 text-xs tracking-[0.3em] uppercase hover:border-luxury-gold transition-all duration-300"
            >
              <span className="font-medium hover:text-luxury-gold transition-colors">
                Contact Me
              </span>
            </a>
          </motion.div>

          {/* Quick Stats Banner under left column */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="grid grid-cols-3 gap-8 md:gap-12 mt-16 md:mt-24 pt-8 border-t border-luxury-gold/10 w-full"
          >
            <div>
              <p className="font-serif text-2xl md:text-3xl text-luxury-gold">8+</p>
              <p className="text-[10px] uppercase tracking-[0.2em] font-light text-luxury-charcoal/50 dark:text-luxury-ivory/50 mt-1">
                Years of Mastery
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl md:text-3xl text-luxury-gold">GCC</p>
              <p className="text-[10px] uppercase tracking-[0.2em] font-light text-luxury-charcoal/50 dark:text-luxury-ivory/50 mt-1">
                UAE &amp; KSA Target markets
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl md:text-3xl text-luxury-gold">0%</p>
              <p className="text-[10px] uppercase tracking-[0.2em] font-light text-luxury-charcoal/50 dark:text-luxury-ivory/50 mt-1">
                Defect margin rate
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: High-Fashion Magazine-Style Portrait Frame */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          {/* Framer background golden wireframe */}
          <motion.div
            initial={{ opacity: 0, rotate: -3, scale: 0.95 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="absolute inset-[6%] border border-luxury-gold/30 rounded-sm z-0 pointer-events-none hidden md:block translate-x-3 translate-y-3"
          />

          {/* Portrait Container with subtle parallax scale */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative w-full aspect-[3/4] max-w-[360px] md:max-w-[420px] rounded-sm overflow-hidden border border-luxury-gold/20 shadow-2xl bg-luxury-beige/20 z-10"
          >
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80"
              alt="Afrah Mohamed Abdella - Editorial Portrait"
              className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Soft overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal/30 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Floating Luxury Detail Badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="absolute bottom-4 -left-4 md:-left-8 bg-luxury-ivory dark:bg-luxury-charcoal border border-luxury-gold/25 p-4 z-20 shadow-lg text-left max-w-[170px]"
          >
            <p className="font-serif italic text-sm text-luxury-gold">"Drape manifests the soul's character"</p>
            <span className="block h-[1px] w-8 bg-luxury-gold/30 my-2" />
            <span className="text-[9px] uppercase tracking-widest text-luxury-charcoal/60 dark:text-luxury-ivory/60 font-light">
              Couture Philosophy
            </span>
          </motion.div>
        </div>
      </div>

      {/* Downward Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-luxury-gold/50 cursor-pointer hover:text-luxury-gold transition-colors duration-300 z-10">
        <span className="text-[9px] uppercase tracking-[0.3em]">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-[1px] h-8 bg-luxury-gold"
        />
      </div>

      {/* Luxury Brand Vertical Stamp */}
      <div 
        className="absolute right-4 bottom-24 hidden xl:block text-[9px] tracking-[0.8em] uppercase opacity-25 dark:opacity-45 text-luxury-charcoal dark:text-luxury-ivory whitespace-nowrap select-none origin-bottom-right rotate-90"
        style={{ writingMode: 'vertical-rl' }}
      >
        Sophistication &bull; Excellence &bull; Craftsmanship
      </div>
    </section>
  );
}
