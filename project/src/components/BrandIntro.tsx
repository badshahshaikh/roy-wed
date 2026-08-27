export default function BrandIntro() {
  return (
    <section className="relative bg-ink-950 bg-grain py-32 lg:py-48 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="reveal text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-10">
          The Roy Wedding Films
        </p>

        <h2 className="reveal reveal-delay-1 font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-ivory-50 leading-[1.15] text-balance">
          Every wedding has a story.
          <br />
          <span className="italic text-champagne-300">
            We preserve the moments, emotions and people
          </span>
          <br />
          that make yours unforgettable.
        </h2>

        <div className="reveal reveal-delay-2 mt-12 w-12 h-px bg-champagne-400/40 mx-auto" />

        <p className="reveal reveal-delay-3 mt-12 max-w-2xl mx-auto text-base sm:text-lg text-ivory-200/60 font-light leading-relaxed text-balance">
          We create photographs and films that don't simply document your wedding —
          they bring you back to how it felt.
        </p>
      </div>
    </section>
  );
}
