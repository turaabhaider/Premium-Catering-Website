import { MapPin } from 'lucide-react';

function InstagramIcon({ size = 17, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-beige/60 border-t border-gold/20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-gold text-xs uppercase tracking-[0.28em] font-semibold mb-3">
          Connect With Us
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-forest font-medium">
          We&apos;d Love to Cater Your Next Event.
        </h2>
        <p className="mt-4 font-serif text-2xl text-charcoal">
          C.M.T. Catering &amp; Events LLC
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-charcoal/80">
          <span className="inline-flex items-center gap-2">
            <MapPin size={17} className="text-gold" />
            South Florida
          </span>
          <a
            href="https://www.instagram.com/caribbeanmixoftrix/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-gold transition-colors"
          >
            <InstagramIcon size={17} className="text-gold" />
            @caribbeanmixoftrix
          </a>
        </div>

        <div className="mt-9">
          <a
            href="#quote"
            className="inline-block px-9 py-3.5 bg-gold text-forest text-xs font-semibold uppercase tracking-[0.2em] rounded-full hover:bg-forest hover:text-ivory transition-all duration-300 shadow-md"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </section>
  );
}