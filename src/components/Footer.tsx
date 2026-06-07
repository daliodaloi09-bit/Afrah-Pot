import { Sparkles, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-luxury-charcoal text-luxury-ivory pt-16 pb-12 overflow-hidden border-t border-luxury-gold/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-luxury-gold/10 items-start">
          {/* Logo & Info */}
          <div className="md:col-span-5 text-left">
            <h3 className="font-serif text-3xl font-light uppercase tracking-widest text-[#FFFFFF] mb-2">
              AFRAH MOHAMED
            </h3>
            <p className="text-[10px] tracking-[0.3em] text-[#C7A26A] uppercase mb-6 font-light">
              Abaya Couture &amp; Production Management
            </p>
            <p className="text-xs text-luxury-ivory/60 font-light leading-relaxed tracking-wider max-w-sm">
              An upscale couture destination tailored for elite Middle Eastern style houses, combining hand-illustrations and high-density draping with strict production blueprints.
            </p>
          </div>

          {/* Jump Links Map */}
          <div className="md:col-span-4 text-left">
            <h4 className="font-serif text-sm tracking-[0.2em] text-[#C7A26A] uppercase mb-4">
              Atelier Directory
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-light text-luxury-ivory/80">
              <a href="#about" className="hover:text-luxury-gold transition-colors tracking-wide">&bull; About Afrah</a>
              <a href="#portfolio" className="hover:text-luxury-gold transition-colors tracking-wide">&bull; Collections</a>
              <a href="#experience" className="hover:text-luxury-gold transition-colors tracking-wide">&bull; Timeline</a>
              <a href="#process" className="hover:text-luxury-gold transition-colors tracking-wide">&bull; Workshop Flow</a>
              <a href="#skills" className="hover:text-luxury-gold transition-colors tracking-wide">&bull; Technical Skills</a>
              <a href="#contact" className="hover:text-luxury-gold transition-colors tracking-wide">&bull; Inquire Atelier</a>
            </div>
          </div>

          {/* Stamps Coordinates */}
          <div className="md:col-span-3 text-left">
            <h4 className="font-serif text-sm tracking-[0.2em] text-[#C7A26A] uppercase mb-4">
              Atelier Standard
            </h4>
            <p className="text-xs text-luxury-ivory/60 leading-relaxed tracking-wider font-light">
              Main operations based in Dubai, UAE with travel routes spanning Riyadh, KSA, and Cairo, Egypt. Specializing in luxury abayas, modest silhouettes, and haute couture production management.
            </p>
          </div>
        </div>

        {/* Bottom credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] uppercase tracking-widest text-luxury-ivory/40">
          <div className="flex items-center gap-1.5">
            <Sparkles size={12} className="text-luxury-gold" />
            <span>© {new Date().getFullYear()} AFRAH MOHAMED ABDELLA. ALL RIGHTS RESERVED.</span>
          </div>

          <p className="font-light">
            Luxury Modestwear Designer &bull; Engineered Portfolio
          </p>

          {/* Scroll back up anchor */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-luxury-gold hover:text-[#FAF7F2] transition-colors cursor-pointer"
            aria-label="Scroll back to top"
          >
            <span>Elevate Top</span>
            <div className="p-2 border border-luxury-gold/20 group-hover:border-luxury-gold rounded-full transition-colors">
              <ArrowUp size={12} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
