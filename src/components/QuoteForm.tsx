import { useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Check, RotateCcw } from 'lucide-react';

interface SubmittedQuote {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  location: string;
  preferences: string;
  details: string;
  submittedAt: string;
}

const STORAGE_KEY = 'cmt_catering_quote_requests';

export default function QuoteForm() {
  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuote | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const quote: SubmittedQuote = {
      reference: `CMT-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName: String(data.get('fullName') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      eventType: String(data.get('eventType') ?? '').trim(),
      eventDate: String(data.get('eventDate') ?? '').trim(),
      guestCount: String(data.get('guestCount') ?? '').trim(),
      location: String(data.get('location') ?? '').trim(),
      preferences: String(data.get('preferences') ?? '').trim(),
      details: String(data.get('details') ?? '').trim(),
      submittedAt: new Date().toLocaleString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as SubmittedQuote[];
      existing.unshift(quote);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 50)));
    } catch {
      // Ignore storage quota/private-mode errors; still confirm in-page.
    }

    setSubmittedQuote(quote);
    setCopied(false);
    form.reset();
  };

  const formatSummary = (q: SubmittedQuote) =>
    [
      `C.M.T. Catering & Events LLC — Inquiry (${q.reference})`,
      `Name: ${q.fullName}`,
      `Email: ${q.email}`,
      `Phone: ${q.phone}`,
      `Event: ${q.eventType} on ${q.eventDate}`,
      `Guests: ${q.guestCount}`,
      `Location: ${q.location}`,
      q.preferences ? `Preferences: ${q.preferences}` : null,
      q.details ? `Details: ${q.details}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopy = async () => {
    if (!submittedQuote) return;
    try {
      await navigator.clipboard.writeText(formatSummary(submittedQuote));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-ivory border border-forest/15 text-charcoal text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition';

  return (
    <section id="quote" className="py-24 md:py-32 bg-ivory">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-gold text-xs uppercase tracking-[0.28em] font-semibold mb-3">
            Inquire Today
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-forest font-medium">
            Let&apos;s Make Your Next Event Delicious.
          </h2>
          <p className="mt-4 text-charcoal/75 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Tell us a little about your upcoming event, and let&apos;s start
            creating a catering experience your guests will remember.
          </p>
        </div>

        <div className="bg-beige/45 p-8 md:p-12 rounded-3xl shadow-lg border border-gold/20">
          {submittedQuote ? (
            <div className="space-y-6 text-center py-4">
              <div className="w-14 h-14 rounded-full bg-forest text-gold flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 size={28} />
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-gold font-semibold">
                  Prototype Request Recorded &nbsp;•&nbsp; {submittedQuote.reference}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl text-forest font-medium mt-2">
                  Thank You, {submittedQuote.fullName}.
                </h3>
                <p className="text-sm text-charcoal/75 mt-2 max-w-lg mx-auto">
                  Saved in your browser for this prototype session (no backend connected).
                  You can copy the summary below to share with C.M.T. Catering &amp; Events.
                </p>
              </div>

              <div className="text-left bg-ivory rounded-2xl p-6 border border-forest/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="block text-[11px] uppercase tracking-widest text-charcoal/55">
                    Event Type &amp; Date
                  </span>
                  <span className="font-medium text-forest">
                    {submittedQuote.eventType} — {submittedQuote.eventDate}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-widest text-charcoal/55">
                    Guest Count &amp; Location
                  </span>
                  <span className="font-medium text-forest">
                    {submittedQuote.guestCount} guests • {submittedQuote.location}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-widest text-charcoal/55">
                    Contact
                  </span>
                  <span className="text-charcoal">
                    {submittedQuote.email} • {submittedQuote.phone}
                  </span>
                </div>
                {submittedQuote.preferences && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-widest text-charcoal/55">
                      Preferences
                    </span>
                    <span className="text-charcoal">{submittedQuote.preferences}</span>
                  </div>
                )}
                {submittedQuote.details && (
                  <div className="sm:col-span-2">
                    <span className="block text-[11px] uppercase tracking-widest text-charcoal/55">
                      Details
                    </span>
                    <span className="text-charcoal">{submittedQuote.details}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full sm:w-auto px-7 py-3.5 bg-gold text-forest text-xs font-semibold uppercase tracking-[0.2em] rounded-full hover:bg-forest hover:text-ivory transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Summary Copied' : 'Copy Inquiry Summary'}
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedQuote(null)}
                  className="w-full sm:w-auto px-7 py-3.5 border border-forest text-forest text-xs font-semibold uppercase tracking-[0.2em] rounded-full hover:bg-forest hover:text-ivory transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  <RotateCcw size={15} />
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-forest font-semibold mb-2">
                    Full Name *
                  </label>
                  <input name="fullName" required placeholder="Your full name" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-forest font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-forest font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input name="phone" type="tel" required placeholder="(305) 555 0199" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-forest font-semibold mb-2">
                    Event Type *
                  </label>
                  <select name="eventType" required className={inputClass} defaultValue="">
                    <option value="" disabled>
                      Select event type
                    </option>
                    <option value="Wedding">Wedding</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Private Event">Private Event</option>
                    <option value="Brunch">Brunch</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-forest font-semibold mb-2">
                    Event Date *
                  </label>
                  <input name="eventDate" type="date" required className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-forest font-semibold mb-2">
                    Estimated Guest Count *
                  </label>
                  <input
                    name="guestCount"
                    type="number"
                    min={1}
                    required
                    placeholder="e.g. 75"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-forest font-semibold mb-2">
                    Event Location *
                  </label>
                  <input
                    name="location"
                    required
                    placeholder="City / Venue in South Florida"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-forest font-semibold mb-2">
                    Catering Preferences
                  </label>
                  <input
                    name="preferences"
                    placeholder="Caribbean, American, Brunch, Custom..."
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-forest font-semibold mb-2">
                  Additional Details
                </label>
                <textarea
                  name="details"
                  rows={4}
                  placeholder="Tell us about your vision, dietary notes, or questions..."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-forest text-ivory text-xs font-semibold uppercase tracking-[0.22em] rounded-full hover:bg-gold hover:text-forest transition-all duration-300 shadow-lg"
              >
                Request My Catering Quote
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}