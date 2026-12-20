import { motion } from 'framer-motion';

const categories = [
  {
    name: 'Caribbean Cuisine',
    description:
      'Bold island-inspired flavors, vibrant marinades, and comforting classics prepared with fresh ingredients. (Sample category — custom menu provided upon inquiry.)',
    image:
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'American Favorites',
    description:
      'Refined takes on timeless American crowd-pleasers crafted to complement any formal or casual gathering. (Sample category.)',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Brunch Experiences',
    description:
      'Curated sweet and savory spreads designed for elevated bridal showers, Sunday gatherings, and celebrations. (Sample category.)',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Custom Catering',
    description:
      'Bespoke culinary concepts tailored to your guest preferences, dietary needs, and event vision. (Sample category.)',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
  },
];

export default function MenuShowcase() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold text-xs uppercase tracking-[0.28em] font-semibold mb-3">
            Our Food &amp; Menu
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-forest font-medium">
            A Taste Worth Gathering For.
          </h2>
          <p className="mt-4 text-charcoal/75 text-base leading-relaxed">
            Explore a delicious blend of Caribbean favorites, American classics,
            and brunch-inspired creations. Specific menu offerings are customized
            per event.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-2xl h-80 shadow-lg"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7 text-ivory">
                <h3 className="font-serif text-3xl font-medium text-gold">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-ivory/85 leading-relaxed max-w-lg">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#quote"
            className="inline-block px-9 py-3.5 bg-forest text-ivory text-xs font-semibold uppercase tracking-[0.2em] rounded-full hover:bg-gold hover:text-forest transition-all duration-300 shadow-md"
          >
            Request a Custom Menu
          </a>
        </div>
      </div>
    </section>
  );
}