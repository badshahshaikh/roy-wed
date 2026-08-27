import { ArrowRight, MessageCircle } from 'lucide-react';
import { ctaBackgroundImage } from '@/data/content';

interface CTASectionProps {
  onEnquire: () => void;
}

export default function CTASection({ onEnquire }: CTASectionProps) {
  return (
    <section id="contact" className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={ctaBackgroundImage}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/50 to-ink-950" />
      </div>

      {/* Content */}
      <div className="relative max-w-3xl mx-auto text-center px-6 py-24">
        <p className="reveal text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-6">
          Begin Your Story
        </p>

        <h2 className="reveal reveal-delay-1 font-serif text-4xl sm:text-5xl lg:text-7xl font-light text-ivory-50 leading-[1.05] text-balance text-shadow-cinematic">
          Your story deserves
          <br />
          <span className="italic text-champagne-300">to be remembered.</span>
        </h2>

        <p className="reveal reveal-delay-2 mt-8 max-w-xl mx-auto text-base sm:text-lg text-ivory-200/60 font-light leading-relaxed text-balance">
          Tell us about your wedding, and let's create something you'll want to relive for years.
        </p>

        <div className="reveal reveal-delay-3 mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onEnquire}
            className="group flex items-center gap-3 bg-ivory-50 text-ink-950 px-10 py-4 text-xs uppercase tracking-widest-2 hover:bg-champagne-300 transition-colors duration-300"
          >
            Start Your Enquiry
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          <a
            href="https://wa.me/919000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-xs uppercase tracking-widest-2 text-ivory-100/80 border border-ivory-200/30 px-10 py-4 hover:bg-ivory-50/10 hover:border-ivory-200/50 transition-all duration-300"
          >
            <MessageCircle size={14} strokeWidth={1.5} />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
