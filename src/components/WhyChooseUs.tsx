import { motion } from 'framer-motion';
import { UtensilsCrossed, Sparkles, Palette, HeartHandshake } from 'lucide-react';

const pillars = [
  {
    icon: UtensilsCrossed,
    title: 'Flavorful Cuisine',
    text: 'Rich Caribbean and American inspirations prepared with fresh ingredients and authentic seasoning.',
  },
  {
    icon: Sparkles,
    title: 'Personalized Experiences',
    text: 'Every menu and setup is thoughtfully tailored to match your celebration, guests, and vision.',
  },
  {
    icon: Palette,
    title: 'Beautiful Food Presentation',
    text: 'Editorial-style plating and table styling that turn every dish into a visual centerpiece.',
  },
  {
    icon: HeartHandshake,
    title: 'Memorable Hospitality',
    text: 'Warm, attentive service from first inquiry to final toast so you can enjoy your own event.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-28 bg-forest text-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold text-xs uppercase tracking-[0.28em] font-semibold mb-3">
            The C.M.T. Standard
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium">
            Every Detail. Every Flavor.{' '}
            <span className="italic text-gold">Every Occasion.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-7 rounded-2xl border border-gold/25 bg-ivory/[0.04] hover:border-gold/60 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center text-gold mb-5">
                  <Icon size={22} />
                </div>
                <h3 className="font-serif text-2xl font-medium text-ivory mb-2">
                  {item.title}
                </h3>
                <p className="text-ivory/75 text-sm leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}