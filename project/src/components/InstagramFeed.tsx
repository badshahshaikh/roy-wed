import { ArrowUpRight, Instagram } from 'lucide-react';
import { instagramImages } from '@/data/content';

export default function InstagramFeed() {
  return (
    <section className="relative bg-ink-950 bg-grain py-24 lg:py-36 px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <p className="reveal text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-4">
              Social Proof
            </p>
            <h2 className="reveal reveal-delay-1 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-ivory-50 leading-none">
              Follow the Stories
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal reveal-delay-2 group flex items-center gap-3 text-xs uppercase tracking-widest-2 text-ivory-100/80 border-b border-ivory-200/30 pb-1 hover:text-champagne-300 hover:border-champagne-400 transition-colors duration-300 w-fit"
          >
            <Instagram size={16} strokeWidth={1.5} />
            Instagram
            <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 lg:gap-3">
          {instagramImages.map((img, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group relative aspect-square overflow-hidden"
              style={{ transitionDelay: `${(i % 6) * 0.08}s` }}
            >
              <img
                src={img}
                alt="Instagram post"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-ink-950/0 group-hover:bg-ink-950/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Instagram size={20} className="text-ivory-50" strokeWidth={1.5} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
