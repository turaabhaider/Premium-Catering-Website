function InstagramIcon({ size = 16, className = '' }: { size?: number; className?: string }) {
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

export default function Footer() {
  return (
    <footer className="bg-forest text-ivory pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-ivory/15">
          <div>
            <p className="font-serif text-3xl font-semibold tracking-wider text-ivory">
              C.M.T.
            </p>
            <p className="text-[11px] uppercase tracking-[0.25em] text-gold mt-1">
              Catering &amp; Events LLC
            </p>
            <p className="mt-4 text-sm text-ivory/75 max-w-xs leading-relaxed italic font-serif">
              &ldquo;Bringing Flavor, Culture &amp; Unforgettable Experiences to
              Your Table.&rdquo;
            </p>
          </div>

          <div className="flex flex-col gap-2.5 text-xs uppercase tracking-[0.18em] text-ivory/80">
            <a href="#home" className="hover:text-gold transition-colors">Home</a>
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#services" className="hover:text-gold transition-colors">Catering Services</a>
            <a href="#menu" className="hover:text-gold transition-colors">Our Menu</a>
            <a href="#gallery" className="hover:text-gold transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
          </div>

          <div className="flex flex-col items-start md:items-end justify-between">
            <div className="text-sm text-ivory/80 md:text-right">
              <p>South Florida</p>
              <a
                href="https://www.instagram.com/caribbeanmixoftrix/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 text-gold hover:text-ivory transition-colors"
              >
                <InstagramIcon size={16} />
                @caribbeanmixoftrix
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/65">
          <p>&copy; {new Date().getFullYear()} C.M.T. Catering &amp; Events LLC. All rights reserved.</p>
          <p className="text-gold tracking-wide">
            Website Prototype by Dixio for CMT Catering
          </p>
        </div>
      </div>
    </footer>
  );
}