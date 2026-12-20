import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-forest"
    >
      {/* Background Image with subtle scale animation */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Refined Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest/75 via-black/45 to-forest/85" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-20">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gold text-xs md:text-sm uppercase tracking-[0.32em] font-medium mb-6"
        >
          South Florida &nbsp;|&nbsp; Catering &amp; Events
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl text-ivory font-medium leading-[1.08] tracking-tight"
        >
          Where Caribbean Flavor Meets{' '}
          <span className="italic text-gold">Unforgettable</span> Experiences.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-7 text-ivory/85 text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-light"
        >
          From intimate brunch gatherings to weddings and corporate celebrations,
          C.M.T. Catering &amp; Events brings exceptional food, thoughtful
          presentation, and unforgettable hospitality to every occasion.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#services"
            className="w-full sm:w-auto px-8 py-3.5 bg-gold text-forest text-xs font-semibold uppercase tracking-[0.2em] rounded-full hover:bg-ivory transition-all duration-300 shadow-lg"
          >
            Explore Our Catering
          </a>
          <a
            href="#quote"
            className="w-full sm:w-auto px-8 py-3.5 border border-ivory/70 text-ivory text-xs font-semibold uppercase tracking-[0.2em] rounded-full hover:border-gold hover:text-gold transition-all duration-300"
          >
            Request a Quote
          </a>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.2, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold/90 hover:text-ivory transition-colors"
        aria-label="Scroll down"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}