import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Linkedin, Instagram, Send, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Bespoke Abaya Couture',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate luxury formulation sending
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', service: 'Bespoke Abaya Couture', message: '' });

      // Auto clear alert
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const contactMethods = [
    {
      icon: <Phone size={18} className="text-luxury-gold" />,
      label: 'Direct Line / WhatsApp',
      value: '+971 50 123 4567',
      sub: 'UAE Coordinates',
      href: 'tel:+971501234567'
    },
    {
      icon: <Mail size={18} className="text-luxury-gold" />,
      label: 'Atelier Email Correspondence',
      value: 'afrah.m.abdella@gmail.com',
      sub: 'Replies within 24 business hours',
      href: 'mailto:afrah.m.abdella@gmail.com'
    },
    {
      icon: <Instagram size={18} className="text-luxury-gold" />,
      label: 'Editorial Visuals & Designs',
      value: '@afrah.abdella.couture',
      sub: 'Abaya aesthetic gallery',
      href: 'https://instagram.com'
    },
    {
      icon: <Linkedin size={18} className="text-luxury-gold" />,
      label: 'Professional Profile & Tech Packs',
      value: 'linkedin.com/in/afrah-mohamed',
      sub: 'Management timeline details',
      href: 'https://linkedin.com'
    }
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-[#FAF7F2] dark:bg-[#1A1A1A] overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Large Prominent Signature Centerpiece */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.4em] text-luxury-gold inline-block mb-3 font-semibold">
            Atelier Invitations
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-luxury-charcoal dark:text-luxury-ivory leading-tight uppercase tracking-tight">
            Let's Create Something Beautiful
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch max-w-6xl mx-auto">
          {/* Left Column: Premium Interactive Form */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -30 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-luxury-ivory dark:bg-luxury-charcoal p-8 md:p-10 border border-luxury-gold/15 dark:border-luxury-gold/5 shadow-xl rounded-sm h-full"
            >
              <h3 className="font-serif text-2xl font-bold mb-1.5 text-luxury-charcoal dark:text-luxury-ivory text-left uppercase tracking-tight">
                Design Inquiries
              </h3>
              <p className="text-xs text-luxury-charcoal/65 dark:text-luxury-ivory/65 font-light leading-relaxed tracking-wider mb-8 text-left">
                Directly connect for bespoke custom bridal drapes, GCC production advisory, luxury abaya collections, or creative workshops.
              </p>

              {/* Success Notification */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3 p-4 mb-6 border border-[#C7A26A] bg-luxury-gold/5 text-luxury-gold text-xs tracking-wider"
                  >
                    <CheckCircle2 size={16} />
                    <span>Your request has been dispatched. Afrah will correspond soon.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                {/* Name */}
                <div className="space-y-1">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-luxury-charcoal/60 dark:text-luxury-ivory/60">
                    Your Full Name / Organisation
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#FAF7F2] dark:bg-[#1A1A1A] border border-luxury-gold/20 focus:border-luxury-gold p-3 text-xs text-luxury-charcoal dark:text-luxury-ivory rounded-sm focus:outline-none transition-colors"
                    placeholder="e.g. Lina Al Maktoum"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-luxury-charcoal/60 dark:text-luxury-ivory/60">
                    Electronic Mail Contact
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#FAF7F2] dark:bg-[#1A1A1A] border border-luxury-gold/20 focus:border-luxury-gold p-3 text-xs text-luxury-charcoal dark:text-luxury-ivory rounded-sm focus:outline-none transition-colors"
                    placeholder="e.g. client@domain.com"
                  />
                </div>

                {/* Service Selection */}
                <div className="space-y-1">
                  <label htmlFor="service" className="text-[10px] uppercase tracking-widest text-luxury-charcoal/60 dark:text-luxury-ivory/60">
                    Assignment Description Of Focus
                  </label>
                  <select
                    id="service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-[#FAF7F2] dark:bg-[#1A1A1A] border border-luxury-gold/20 focus:border-luxury-gold p-3 text-xs text-luxury-charcoal dark:text-luxury-ivory rounded-sm focus:outline-none transition-colors cursor-pointer"
                  >
                    <option>Bespoke Abaya Couture</option>
                    <option>Production Management Consult</option>
                    <option>Luxury Modestwear Collaboration</option>
                    <option>Atelier Guest Mentoring</option>
                    <option>Brand Representation Inquiries</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-luxury-charcoal/60 dark:text-luxury-ivory/60">
                    Message specifics
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#FAF7F2] dark:bg-[#1A1A1A] border border-luxury-gold/20 focus:border-luxury-gold p-3 text-xs text-luxury-charcoal dark:text-luxury-ivory rounded-sm focus:outline-none transition-colors"
                    placeholder="Describe your design specifications, collection details or timeline scopes..."
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2.5 bg-luxury-charcoal dark:bg-luxury-ivory text-luxury-ivory dark:text-luxury-charcoal py-4 text-xs font-medium tracking-[0.3em] uppercase transition-all duration-300 border border-luxury-charcoal dark:border-luxury-ivory hover:bg-luxury-gold hover:text-luxury-charcoal hover:border-luxury-gold cursor-pointer"
                >
                  {loading ? (
                    'Transmitting ...'
                  ) : (
                    <>
                      Transmit Inquiry <Send size={12} />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Right Column: Handcrafted Directory */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 30 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-6 h-full justify-start text-left"
            >
              {contactMethods.map((method, index) => (
                <a
                  href={method.href}
                  target="_blank"
                  rel="noreferrer"
                  key={index}
                  className="flex items-start gap-4 p-5 bg-luxury-ivory dark:bg-luxury-charcoal border border-luxury-gold/10 hover:border-luxury-gold/50 transition-all duration-300 rounded-sm relative group overflow-hidden"
                >
                  {/* Absolute backdrop glow */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-luxury-gold/5 rounded-full blur-xl pointer-events-none transform translate-x-12 -translate-y-12 transition-transform duration-500 group-hover:translate-x-6 group-hover:-translate-y-6" />

                  {/* Icon */}
                  <div className="p-3 bg-white dark:bg-black/30 border border-luxury-gold/15 rounded-sm shrink-0">
                    {method.icon}
                  </div>

                  {/* Metadata labels */}
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest text-[#B38F58]">
                      {method.label}
                    </p>
                    <h4 className="font-serif text-base font-bold text-luxury-charcoal dark:text-luxury-ivory mb-1 group-hover:text-luxury-gold transition-colors duration-300 break-all md:break-normal tracking-wide">
                      {method.value}
                    </h4>
                    <p className="text-[9px] uppercase tracking-wider text-luxury-charcoal/50 dark:text-luxury-ivory/50">
                      {method.sub}
                    </p>
                  </div>
                </a
              >
              ))}

              {/* Fine Signature Note */}
              <div className="p-6 border border-dashed border-luxury-gold/25 mt-auto text-left rounded-sm relative">
                <div className="absolute top-4 right-4 text-luxury-gold/20">
                  <Sparkles size={18} />
                </div>
                <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-gold mb-2 font-medium">Atelier Note</h4>
                <p className="text-[11px] leading-relaxed tracking-wider text-luxury-charcoal/60 dark:text-luxury-ivory/60 font-light">
                  Afrah Mohamed Abdella holds active design consultations across Dubai, Riyadh, and Cairo ateliers. Private appointments must be registered at least two intervals in advance to maintain luxury focus standards.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
