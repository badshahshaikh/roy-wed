import { useState } from 'react';
import { Play, ArrowRight } from 'lucide-react';
import { films } from '@/data/content';

export default function CinematicFilms() {
  const [activeFilm, setActiveFilm] = useState(films[0]);

  return (
    <section id="films" className="relative bg-ink-900 py-24 lg:py-36 px-6 lg:px-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="reveal text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-4">
            Cinematic Films
          </p>
          <h2 className="reveal reveal-delay-1 font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-ivory-50 leading-none">
            Weddings in Motion
          </h2>
          <p className="reveal reveal-delay-2 mt-6 text-base sm:text-lg text-ivory-200/50 font-light italic">
            Some moments deserve more than a photograph.
          </p>
        </div>

        {/* Main film display */}
        <div className="reveal reveal-delay-1 relative group cursor-pointer overflow-hidden">
          <div className="relative aspect-video lg:aspect-[21/9] overflow-hidden">
            <img
              key={activeFilm.id}
              src={activeFilm.image}
              alt={activeFilm.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-ink-950/30 group-hover:bg-ink-950/40 transition-colors duration-500" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-ivory-50/10 animate-ping" />
                <div className="relative w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-ivory-50/90 flex items-center justify-center group-hover:bg-champagne-300 group-hover:scale-110 transition-all duration-500">
                  <Play size={28} className="text-ink-950 ml-1" fill="currentColor" />
                </div>
              </div>
            </div>

            {/* Film info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10 bg-gradient-to-t from-ink-950/90 to-transparent">
              <div className="flex items-end justify-between flex-wrap gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest-3 text-champagne-300 mb-2">
                    {activeFilm.location} · {activeFilm.year} · {activeFilm.duration}
                  </p>
                  <h3 className="font-serif text-2xl lg:text-4xl font-light text-ivory-50">
                    {activeFilm.title}
                  </h3>
                </div>
                <button className="flex items-center gap-2 text-xs uppercase tracking-widest-2 text-ivory-100/80 border-b border-ivory-200/30 pb-1 hover:text-champagne-300 hover:border-champagne-400 transition-colors duration-300">
                  Watch Film
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Film thumbnails */}
        <div className="reveal reveal-delay-2 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {films.map((film) => (
            <button
              key={film.id}
              onClick={() => setActiveFilm(film)}
              className={`group relative aspect-video overflow-hidden transition-all duration-500 ${
                activeFilm.id === film.id
                  ? 'ring-1 ring-champagne-400'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={film.image}
                alt={film.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-ink-950/40" />
              <div className="absolute bottom-0 left-0 p-4">
                <p className="text-[9px] uppercase tracking-widest-2 text-champagne-300 mb-1">
                  {film.duration}
                </p>
                <p className="font-serif text-sm text-ivory-50 text-left">{film.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
