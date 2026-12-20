import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: 'Weddings',
    description:
      'Beautifully curated catering experiences for your special day, with thoughtful menus and presentation.',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Birthdays & Celebrations',
    description:
      'Make every birthday and special occasion memorable with delicious food and personalized catering.',
    image:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Corporate Events',
    description:
      'Professional catering for business gatherings, company celebrations, meetings, and corporate functions.',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Private Events & Brunch',
    description:
      'Elevated brunch experiences, intimate gatherings, and personalized private event catering.',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-beige/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold text-xs uppercase tracking-[0.28em] font-semibold mb-3">
            Catering Services
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-forest font-medium">
            Tailored for Every Occasion
          </h2>
          <div className="gold-divider max-w-xs mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
          {services.map((service, idx) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group bg-ivory rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-serif text-2xl text-forest font-medium mb-2">
                  {service.title}
                </h3>
                <p className="text-charcoal/75 text-sm leading-relaxed flex-grow">
                  {service.description}
                </p>
                <a
                  href="#quote"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold hover:text-forest transition-colors"
                >
                  Explore Service <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}