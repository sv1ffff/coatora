import Reveal from "./Reveal";

const specs = [
  ["Film thickness", "8.5 mil urethane"],
  ["Self-healing", "Re-flows above 60 °C"],
  ["Coverage", "Full front · track pack · full body"],
  ["Warranty", "10 years, transferable"],
];

export default function Film() {
  return (
    <section className="bg-white pb-20 pt-16 text-[#0b0b0c] lg:pb-28 lg:pt-24">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-[18px]">
              <img
                src="/img/film-beading.jpg"
                alt="Water beading on a freshly coated car bonnet"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <span className="card-tag absolute bottom-4 left-4 text-white/85">After 6 months · unwashed</span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div>
              <p className="eyebrow dot text-[#0b0b0c]/50">03 / The film</p>
              <h2 className="display mt-6 max-w-[460px] text-[clamp(2rem,3.8vw,3rem)]">
                Ten years of gloss, measured in microns.
              </h2>
              <p className="mt-5 max-w-[420px] text-[14px] leading-[1.75] text-[#0b0b0c]/60">
                We only fit film we would put on our own cars. Every roll is logged, every panel is
                plotted before it is cut, and edges are wrapped — never left exposed to lift.
              </p>

              <dl className="mt-8 divide-y divide-[#0b0b0c]/10 border-y border-[#0b0b0c]/10">
                {specs.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-6 py-3.5">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#0b0b0c]/40">{k}</dt>
                    <dd className="text-right text-[13px] text-[#0b0b0c]/80">{v}</dd>
                  </div>
                ))}
              </dl>

              <a href="#book" className="group mt-7 inline-flex items-center gap-2 text-[13px] font-medium text-[#0b0b0c]">
                <span className="border-b border-[#0b0b0c]/25 pb-0.5 transition group-hover:border-[#0b0b0c]">
                  Ask for a film quote
                </span>
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
