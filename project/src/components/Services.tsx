import { services } from '@/data/content';

export default function Services() {
  return (
    <section id="services" className="relative bg-ink-950 bg-grain py-24 lg:py-36 px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="reveal text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-4">
            Our Craft
          </p>
          <h2 className="reveal reveal-delay-1 font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-ivory-50 leading-none">
            What We Create
          </h2>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {services.map((service, i) => (
            <article
              key={service.id}
              className="reveal group relative bg-ink-950 overflow-hidden"
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-56 lg:h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3 className="font-serif text-xl lg:text-2xl font-light text-ivory-50 group-hover:text-champagne-300 transition-colors duration-300">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm text-ivory-200/50 font-light leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Hover accent line */}
              <div className="h-px bg-champagne-400 w-0 group-hover:w-full transition-all duration-700" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
