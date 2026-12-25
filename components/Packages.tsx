import Reveal from "./Reveal";

const plans = [
  {
    name: "Essential",
    tagline: "Ceramic only",
    price: "6,500",
    unit: "from EGP",
    features: [
      "Two-stage decontamination wash",
      "Single-layer 9H ceramic coating",
      "Wheels & glass coated",
      "3-year coating warranty",
    ],
    featured: false,
  },
  {
    name: "Signature",
    tagline: "Full-front PPF + ceramic",
    price: "18,000",
    unit: "from EGP",
    features: [
      "Everything in Essential",
      "Full-front PPF: bumper, bonnet, wings, mirrors",
      "Paint correction on remaining panels",
      "10-year film warranty",
      "Annual inspection included",
    ],
    featured: true,
  },
  {
    name: "Track",
    tagline: "Full body + tint",
    price: "34,000",
    unit: "from EGP",
    features: [
      "Everything in Signature",
      "Full-body self-healing PPF",
      "Ceramic tint on all glass",
      "Ceramic top-coat over the film",
      "Loaner for the install week",
    ],
    featured: false,
  },
];

export default function Packages() {
  return (
    <section id="packages" className="bg-bone pb-20 pt-16 text-[#0b0b0c] lg:pb-28 lg:pt-24">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow dot text-[#0b0b0c]/50">05 / Packages</p>
        </Reveal>
        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal delay={60}>
            <h2 className="display max-w-[540px] text-[clamp(2rem,4vw,3.2rem)]">
              Fixed prices, written scopes, no surprises at pickup.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-[320px] text-[13.5px] leading-[1.75] text-[#0b0b0c]/55">
              Every package includes the intake inspection, a photo log and a handover walkaround.
              Prices are for a two-door coupe; SUVs and larger panels are quoted on inspection.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <div
                className={`flex h-full flex-col rounded-[16px] border p-6 ${
                  p.featured
                    ? "border-[#0e0e10] bg-[#0e0e10] text-white shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]"
                    : "border-[#0b0b0c]/10 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className={`font-display text-[19px] font-medium ${p.featured ? "text-white" : "text-[#0b0b0c]"}`}>
                      {p.name}
                    </h3>
                    <p className={`mt-1 text-[11.5px] uppercase tracking-[0.14em] ${p.featured ? "text-white/45" : "text-[#0b0b0c]/40"}`}>
                      {p.tagline}
                    </p>
                  </div>
                  {p.featured && (
                    <span className="rounded-full bg-accent px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-white">
                      Most booked
                    </span>
                  )}
                </div>

                <div className="mt-7 flex items-baseline gap-2">
                  <span className={`display text-[clamp(2rem,3.4vw,2.6rem)] ${p.featured ? "text-white" : "text-[#0b0b0c]"}`}>
                    {p.price}
                  </span>
                  <span className={`text-[11px] uppercase tracking-[0.14em] ${p.featured ? "text-white/40" : "text-[#0b0b0c]/40"}`}>
                    {p.unit}
                  </span>
                </div>

                <ul className={`mt-6 flex-1 space-y-3 border-t pt-6 ${p.featured ? "border-white/10" : "border-[#0b0b0c]/10"}`}>
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="mt-[3px] shrink-0" aria-hidden="true">
                        <path d="M2.5 7.3 5.6 10.4 11.5 4.2" stroke={p.featured ? "#ff7a45" : "#ff4d16"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className={`text-[12.5px] leading-[1.6] ${p.featured ? "text-white/70" : "text-[#0b0b0c]/65"}`}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#book"
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[13px] font-medium transition ${
                    p.featured
                      ? "bg-accent text-white hover:bg-[#ff5c2a]"
                      : "border border-[#0b0b0c]/15 bg-transparent text-[#0b0b0c] hover:border-[#0b0b0c]/40"
                  }`}
                >
                  Book {p.name}
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
