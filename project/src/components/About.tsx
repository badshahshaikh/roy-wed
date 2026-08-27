import { ArrowRight } from 'lucide-react';
import { aboutImage, aboutSecondaryImage } from '@/data/content';

interface AboutProps {
  onEnquire: () => void;
}

export default function About({ onEnquire }: AboutProps) {
  return (
    <section id="about" className="relative bg-ink-950 bg-grain py-24 lg:py-36 px-6 lg:px-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images */}
          <div className="reveal relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={aboutImage}
                alt="The Roy Wedding Films team at work"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 lg:-right-12 w-1/2 aspect-square overflow-hidden border-8 border-ink-950 hidden sm:block">
              <img
                src={aboutSecondaryImage}
                alt="Behind the scenes"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="reveal text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-4">
              About Us
            </p>
            <h2 className="reveal reveal-delay-1 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-ivory-50 leading-[1.1]">
              The People Behind
              <br />
              <span className="italic text-champagne-300">the Stories</span>
            </h2>

            <div className="reveal reveal-delay-2 mt-8 space-y-6">
              <p className="text-base text-ivory-200/60 font-light leading-relaxed">
                The Roy Wedding Films is a collective of photographers, cinematographers, and
                storytellers who believe a wedding deserves more than documentation — it deserves
                a film.
              </p>
              <p className="text-base text-ivory-200/60 font-light leading-relaxed">
                Our approach is built on storytelling, authentic moments, and cinematic visuals.
                We work with quiet intention, an obsession with detail, and a commitment to a
                personal experience that begins long before the wedding day and continues well
                after it.
              </p>
            </div>

            {/* Values */}
            <div className="reveal reveal-delay-3 mt-10 grid grid-cols-2 gap-4">
              {['Storytelling', 'Authentic Moments', 'Cinematic Visuals', 'Attention to Detail', 'Personal Experience', 'Professional Production'].map(
                (value) => (
                  <div key={value} className="flex items-center gap-3">
                    <div className="w-1 h-1 rounded-full bg-champagne-400" />
                    <span className="text-xs uppercase tracking-widest-2 text-ivory-200/60">
                      {value}
                    </span>
                  </div>
                )
              )}
            </div>

            <button
              onClick={onEnquire}
              className="reveal reveal-delay-4 mt-10 group flex items-center gap-3 text-xs uppercase tracking-widest-2 text-ivory-50 border-b border-ivory-200/30 pb-1 hover:text-champagne-300 hover:border-champagne-400 transition-colors duration-300"
            >
              Meet The Team
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
