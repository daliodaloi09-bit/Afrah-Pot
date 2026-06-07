import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Couture Portfolio', href: '#portfolio' },
    { name: 'Skills & Mastery', href: '#skills' },
    { name: 'Creative Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-luxury-ivory/95 dark:bg-luxury-charcoal/95 border-b border-luxury-gold/10 py-4 backdrop-blur-md shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand Title */}
          <a
            href="#"
            className="flex flex-col text-left group"
          >
            <span className="font-serif tracking-[0.2em] text-lg md:text-xl font-bold uppercase transition-colors group-hover:text-luxury-gold">
              Afrah Mohamed
            </span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-luxury-gold font-light">
              Abaya Couture &amp; Production
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-8 text-xs font-light tracking-[0.2em] uppercase">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="relative py-2 hover:text-luxury-gold transition-colors duration-300 group"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4 pl-4 border-l border-luxury-gold/20">
              {/* Light/Dark Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 text-luxury-charcoal dark:text-luxury-ivory hover:text-luxury-gold dark:hover:text-luxury-gold transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </nav>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              onClick={toggleDarkMode}
              className="p-2 text-luxury-charcoal dark:text-luxury-ivory hover:text-luxury-gold transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-luxury-charcoal dark:text-luxury-ivory hover:text-luxury-gold transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 pt-28 bg-luxury-ivory dark:bg-luxury-charcoal z-30 lg:hidden px-8 flex flex-col justify-start"
          >
            <ul className="flex flex-col gap-6 text-sm font-light tracking-[0.25em] uppercase border-t border-luxury-gold/10 pt-8">
              {navLinks.map((link, idx) => (
                <motion.li
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-2 text-lg font-serif hover:text-luxury-gold transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mt-auto mb-12 border-t border-luxury-gold/10 pt-8 flex flex-col gap-4 text-xs font-light text-luxury-charcoal/60 dark:text-luxury-ivory/60 tracking-wider">
              <p>© {new Date().getFullYear()} Afrah Mohamed Abdella</p>
              <p>UAE &amp; KSA Luxury Fashion Specialist</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
