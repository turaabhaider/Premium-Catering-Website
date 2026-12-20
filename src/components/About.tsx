import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* Image Composition */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
              alt="Elegantly plated catering dish"
              className="w-full h-[460px] md:h-[540px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="hidden sm:block absolute -bottom-6 -right-6 bg-forest text-ivory px-7 py-5 rounded-xl shadow-xl border border-gold/30">
            <p className="font-serif text-xl italic text-gold">Crafted With Care</p>
            <p className="text-xs uppercase tracking-[0.2em] text-ivory/80 mt-1">
              Caribbean &amp; American Fusion
            </p>
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold text-xs uppercase tracking-[0.28em] font-semibold mb-4">
            Our Story &nbsp;|&nbsp; South Florida
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-forest font-medium leading-tight">
            More Than Catering.
            <br />
            <span className="italic text-gold">It&apos;s an Experience.</span>
          </h2>
          <div className="w-16 h-[2px] bg-gold my-7" />
          <p className="text-charcoal/80 text-base md:text-lg leading-relaxed mb-6">
            At C.M.T. Catering &amp; Events, every gathering deserves something
            special. We combine flavorful cuisine, thoughtful presentation, and
            personalized service to make your celebrations memorable.
          </p>
          <p className="text-charcoal/75 text-base leading-relaxed mb-8">
            Whether you&apos;re planning an intimate brunch, a wedding, a
            birthday, or a corporate event, we&apos;re here to bring your vision
            to the table.
          </p>
          <a
            href="#quote"
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest border-b-2 border-gold pb-1.5 hover:text-gold transition-colors"
          >
            Start Planning Your Event
          </a>
        </motion.div>
      </div>
    </section>
  );
}