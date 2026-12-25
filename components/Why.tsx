import Reveal from "./Reveal";

const stats = [
  { value: "2,400", suffix: "+", label: "Cars coated, filmed or tinted" },
  { value: "12", suffix: "yr", label: "Detailing in the same bay" },
  { value: "10", suffix: "yr", label: "Film & coating warranty" },
  { value: "4.9", suffix: "/5", label: "Average from 860+ reviews" },
];

const partners = ["QUARTZ FILM", "VIRIDIAN", "AXIOM SHIELD", "NORDGLASS", "ORBITAL"];

export default function Why() {
  return (
    <section id="why" className="relative bg-white pb-16 pt-16 text-[#0b0b0c] lg:pb-24 lg:pt-[210px]">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow dot text-[#0b0b0c]/50">01 / Why Coatora</p>
        </Reveal>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-16">
          <Reveal delay={60}>
            <h2 className="display max-w-[620px] text-[clamp(2.1rem,4.4vw,3.4rem)] text-[#0b0b0c]">
              Trusted by owners who notice every panel.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="max-w-[420px] lg:pb-2">
              <p className="text-[14px] leading-[1.75] text-[#0b0b0c]/60">
                Every car is prepped, corrected and protected in a dust-controlled bay — then
                inspected under studio lights before it leaves.
              </p>
              <a href="#work" className="group mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-[#0b0b0c]">
                <span className="border-b border-[#0b0b0c]/25 pb-0.5 transition group-hover:border-[#0b0b0c]">
                  Meet the studio
                </span>
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-y-10 border-t border-[#0b0b0c]/10 pt-10 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70}>
              <div>
                <p className="display text-[clamp(2.4rem,4.6vw,3.4rem)] text-[#0b0b0c]">
                  {s.value}
                  <span className="text-accent">{s.suffix}</span>
                </p>
                <p className="mt-2.5 max-w-[150px] text-[11px] uppercase tracking-[0.12em] text-[#0b0b0c]/45">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-14 rounded-[18px] bg-bone px-6 py-6 lg:px-8">
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-10">
              <p className="eyebrow shrink-0 text-[#0b0b0c]/40">Certified installer for</p>
              <div className="grid w-full grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between lg:gap-4">
                {partners.map((p) => (
                  <div key={p} className="flex items-center gap-2 opacity-45 transition hover:opacity-70">
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M10 1.5 18 6v8l-8 4.5L2 14V6l8-4.5Z" stroke="#0b0b0c" strokeWidth="1.2" />
                      <path d="M6.5 11.5 10 8l3.5 3.5-3.5 3-3.5-3Z" fill="#0b0b0c" />
                    </svg>
                    <span className="font-display text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#0b0b0c]">
                      {p}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
