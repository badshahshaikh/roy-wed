import { ArrowRight, ArrowDown } from 'lucide-react';
import { heroImage } from '@/data/content';

interface HeroProps {
  onEnquire: () => void;
}

export default function Hero({ onEnquire }: HeroProps) {
  return (
    <section id="top" className="relative h-screen min-h-[640px] w-full overflow-hidden bg-ink-950">
      {/* Background image with slow zoom */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Cinematic wedding moment"
          className="w-full h-full object-cover animate-slow-zoom"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-ink-950/20 to-ink-950/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/30 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-950/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <p className="hero-line hero-line-delay-1 text-[10px] sm:text-xs uppercase tracking-widest-3 text-ivory-200/70 mb-6 sm:mb-8">
          <span>Wedding Photography & Cinematic Films</span>
        </p>

        <h1 className="font-serif text-ivory-50 text-shadow-cinematic">
          <span className="hero-line hero-line-delay-2 block text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light leading-[0.95]">
            <span>Stories worth</span>
          </span>
          <span className="hero-line hero-line-delay-3 block text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light italic leading-[0.95]">
            <span>remembering.</span>
          </span>
          <span className="hero-line hero-line-delay-4 block text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light leading-[0.95] mt-2">
            <span>Films worth reliving.</span>
          </span>
        </h1>

        <p
          className="mt-8 sm:mt-10 max-w-md text-sm sm:text-base text-ivory-100/70 font-light text-balance opacity-0"
          style={{ animation: 'fadeUp 1s ease-out 1.2s forwards' }}
        >
          Wedding photography and cinematic films crafted around your story.
        </p>

        <div
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center gap-4 opacity-0"
          style={{ animation: 'fadeUp 1s ease-out 1.4s forwards' }}
        >
          <button
            onClick={onEnquire}
            className="group flex items-center gap-3 bg-ivory-50 text-ink-950 px-8 py-4 text-xs uppercase tracking-widest-2 hover:bg-champagne-300 transition-colors duration-300"
          >
            Enquire Now
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          <button
            onClick={() => document.querySelector('#stories')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-xs uppercase tracking-widest-2 text-ivory-100/80 border-b border-ivory-200/30 pb-1 hover:border-champagne-400 hover:text-champagne-300 transition-colors duration-300"
          >
            Explore Our Stories
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0"
        style={{ animation: 'fadeIn 1s ease-out 2s forwards' }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest-3 text-ivory-200/50">Scroll</span>
          <ArrowDown size={14} className="text-ivory-200/50 animate-bounce" strokeWidth={1.5} />
        </div>
      </div>
    </section>
  );
}
