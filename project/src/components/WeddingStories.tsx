import { ArrowUpRight } from 'lucide-react';
import { weddingStories } from '@/data/content';

export default function WeddingStories() {
  return (
    <section id="stories" className="relative bg-ink-950 bg-grain py-24 lg:py-36 px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 lg:mb-24">
          <div>
            <p className="reveal text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-4">
              Selected Work
            </p>
            <h2 className="reveal reveal-delay-1 font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-ivory-50 leading-none">
              Wedding Stories
            </h2>
          </div>
          <p className="reveal reveal-delay-2 max-w-xs text-sm text-ivory-200/50 font-light leading-relaxed">
            Each project is a complete narrative — not a gallery, but a story told frame by frame.
          </p>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {weddingStories.map((story, i) => {
            const colSpan = story.span === 'wide' ? 'lg:col-span-2' : '';
            const rowSpan = story.span === 'tall' ? 'lg:row-span-2' : '';
            const heightClass =
              story.span === 'tall'
                ? 'h-[400px] lg:h-full min-h-[500px]'
                : story.span === 'wide'
                ? 'h-[300px] lg:h-[340px]'
                : 'h-[300px] lg:h-[340px]';

            return (
              <article
                key={story.id}
                className={`reveal group relative overflow-hidden cursor-pointer ${colSpan} ${rowSpan}`}
                style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
              >
                <div className={`relative w-full ${heightClass} overflow-hidden`}>
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />
                  <div className="absolute inset-0 bg-ink-950/0 group-hover:bg-ink-950/20 transition-colors duration-500" />
                </div>

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <div className="overflow-hidden">
                    <p className="text-[10px] uppercase tracking-widest-3 text-champagne-300 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      {story.location} · {story.year}
                    </p>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl lg:text-3xl font-light text-ivory-50 leading-tight">
                    {story.title}
                  </h3>
                  <div className="overflow-hidden max-h-0 group-hover:max-h-20 transition-all duration-500">
                    <p className="mt-3 text-sm text-ivory-200/60 font-light leading-relaxed">
                      {story.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-ivory-100/70 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-[10px] uppercase tracking-widest-2">View Story</span>
                    <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
