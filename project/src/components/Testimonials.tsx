import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { testimonials } from '@/data/content';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = testimonials[active];

  return (
    <section
      className="relative bg-ink-900 py-24 lg:py-36 px-6 lg:px-10 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Large decorative quote mark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 lg:left-20 lg:translate-x-0 opacity-5">
        <Quote size={120} className="text-ivory-50" strokeWidth={1} />
      </div>

      <div className="max-w-4xl mx-auto text-center relative">
        <p className="reveal text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-12">
          Words from Our Couples
        </p>

        {/* Quote */}
        <div className="min-h-[200px] lg:min-h-[180px] flex items-center justify-center">
          <blockquote
            key={current.id}
            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light italic text-ivory-50 leading-[1.3] text-balance"
            style={{ animation: 'fadeIn 0.8s ease-out forwards' }}
          >
            "{current.quote}"
          </blockquote>
        </div>

        {/* Client info */}
        <div
          key={`info-${current.id}`}
          className="mt-10"
          style={{ animation: 'fadeIn 0.8s ease-out 0.2s forwards' }}
        >
          <p className="text-sm uppercase tracking-widest-2 text-ivory-100/80">
            {current.clientName}
          </p>
          <p className="mt-1 text-xs text-ivory-200/40 font-light">
            {current.location} · {current.year}
          </p>
        </div>

        {/* Controls */}
        <div className="mt-12 flex items-center justify-center gap-8">
          <button
            onClick={() => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
            className="text-ivory-200/40 hover:text-champagne-300 transition-colors duration-300"
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={20} strokeWidth={1.5} />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-3">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`h-1 transition-all duration-500 ${
                  i === active
                    ? 'w-8 bg-champagne-400'
                    : 'w-1 bg-ivory-200/20 hover:bg-ivory-200/40'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setActive((prev) => (prev + 1) % testimonials.length)}
            className="text-ivory-200/40 hover:text-champagne-300 transition-colors duration-300"
            aria-label="Next testimonial"
          >
            <ArrowRight size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
