import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';
import { clientReviews } from '../data';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoSlide = () => {
    stopAutoSlide();
    timerRef.current = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % clientReviews.length);
    }, 6000);
  };

  const stopAutoSlide = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  const handlePrev = () => {
    stopAutoSlide();
    setIndex((prevIndex) => (prevIndex - 1 + clientReviews.length) % clientReviews.length);
    startAutoSlide();
  };

  const handleNext = () => {
    stopAutoSlide();
    setIndex((prevIndex) => (prevIndex + 1) % clientReviews.length);
    startAutoSlide();
  };

  const currentReview = clientReviews[index];

  return (
    <section className="relative py-24 md:py-32 bg-luxury-ivory dark:bg-luxury-charcoal overflow-hidden transition-colors duration-500">
      {/* Decorative Blur Ambient Circles */}
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] bg-luxury-beige/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center">
        {/* Header Label */}
        <div className="mb-14">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold inline-block mb-3 font-semibold">
            VERDICT &amp; COLLABORATIONS
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-charcoal dark:text-luxury-ivory leading-tight uppercase tracking-tight">
            Executive Testimonials
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold mx-auto mt-6" />
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[360px] md:min-h-[280px] flex items-center justify-center max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentReview.id}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="absolute w-full"
            >
              {/* Luxury Glassmorphism Card */}
              <div className="bg-white/40 dark:bg-black/25 backdrop-blur-md p-8 md:p-12 border border-luxury-gold/20 dark:border-luxury-gold/5 shadow-2xl rounded-sm">
                
                {/* Gold Quote Mark Icon */}
                <div className="flex justify-center text-luxury-gold/20 mb-6">
                  <Quote size={48} className="fill-luxury-gold/10" />
                </div>

                {/* Testimonial Core Quote Prose */}
                <blockquote className="font-serif text-base sm:text-xl md:text-2xl font-light text-luxury-charcoal dark:text-luxury-ivory leading-relaxed tracking-wide italic max-w-3xl mx-auto mb-8">
                  "{currentReview.quote}"
                </blockquote>

                {/* Review Author credentials */}
                <div>
                  <h4 className="font-serif text-lg text-luxury-gold tracking-wider font-bold uppercase">
                    {currentReview.author}
                  </h4>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-luxury-charcoal/50 dark:text-luxury-ivory/50 mt-1">
                    {currentReview.role} &bull; <span className="text-luxury-gold/80">{currentReview.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Indicators & Manual Triggers */}
        <div className="flex items-center justify-center gap-6 mt-12 relative z-20">
          {/* Prevent Carousel actions from propagating */}
          <button
            onClick={handlePrev}
            className="p-3 border border-luxury-gold/20 hover:border-luxury-gold/75 text-luxury-charcoal dark:text-luxury-ivory hover:text-luxury-gold transition-colors duration-300 rounded-full cursor-pointer bg-luxury-ivory dark:bg-luxury-charcoal"
            aria-label="Previous slide"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Bullet progression states */}
          <div className="flex gap-2.5">
            {clientReviews.map((rev, idx) => (
              <button
                key={rev.id}
                onClick={() => {
                  stopAutoSlide();
                  setIndex(idx);
                  startAutoSlide();
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
                  index === idx ? 'bg-luxury-gold w-6' : 'bg-luxury-gold/30 hover:bg-luxury-gold'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 border border-luxury-gold/20 hover:border-luxury-gold/75 text-luxury-charcoal dark:text-luxury-ivory hover:text-luxury-gold transition-colors duration-300 rounded-full cursor-pointer bg-luxury-ivory dark:bg-luxury-charcoal"
            aria-label="Next slide"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
