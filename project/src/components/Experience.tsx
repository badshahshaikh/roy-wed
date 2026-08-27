const stages = [
  {
    number: '01',
    title: 'Connect',
    description:
      'We begin by understanding you as a couple — your story, your vision, and the moments that matter most.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'Every detail is considered. We plan the photography and cinematography around the rhythm of your celebration.',
  },
  {
    number: '03',
    title: 'Capture',
    description:
      'On the day, we move with quiet intention — capturing authentic moments, emotions, and celebrations as they unfold.',
  },
  {
    number: '04',
    title: 'Relive',
    description:
      'You receive photographs and films designed to be remembered — and relived — for years to come.',
  },
];

export default function Experience() {
  return (
    <section className="relative bg-ink-900 py-24 lg:py-36 px-6 lg:px-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-20 lg:mb-28">
          <p className="reveal text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-4">
            The Experience
          </p>
          <h2 className="reveal reveal-delay-1 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-ivory-50 leading-[1.1] text-balance">
            More than coverage.
            <br />
            <span className="italic text-champagne-300">A complete experience.</span>
          </h2>
        </div>

        {/* Stages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px lg:gap-0">
          {stages.map((stage, i) => (
            <div
              key={stage.number}
              className="reveal group relative px-6 lg:px-8 py-8 lg:py-10 lg:border-l lg:first:border-l-0 border-white/5"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {/* Number */}
              <div className="font-serif text-6xl lg:text-7xl font-light text-ivory-50/10 group-hover:text-champagne-400/30 transition-colors duration-500">
                {stage.number}
              </div>

              {/* Title */}
              <h3 className="mt-4 font-serif text-2xl lg:text-3xl font-light text-ivory-50 group-hover:text-champagne-300 transition-colors duration-300">
                {stage.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm text-ivory-200/50 font-light leading-relaxed max-w-xs">
                {stage.description}
              </p>

              {/* Accent line */}
              <div className="mt-8 h-px bg-champagne-400/20 w-12 group-hover:w-20 group-hover:bg-champagne-400/50 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
