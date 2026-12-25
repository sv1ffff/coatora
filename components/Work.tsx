import Reveal from "./Reveal";

const shots = [
  { src: "/img/work-1.jpg", alt: "Black supercar under studio lighting after a full-body film install", title: "Full-body PPF", meta: "Coupe · 4 days" },
  { src: "/img/work-2.jpg", alt: "Dark car with water beading on the bonnet after ceramic coating", title: "Ceramic + 20% tint", meta: "Saloon · 2 days" },
  { src: "/img/work-3.jpg", alt: "Orange classic sports car in a dark studio", title: "Paint correction", meta: "Classic · 3 days" },
  { src: "/img/work-4.jpg", alt: "Front end of a black car with wrapped edges", title: "Full-front PPF", meta: "SUV · 2 days" },
  { src: "/img/work-5.jpg", alt: "Dark car in an underground garage with tinted glass", title: "Ceramic tint", meta: "Hatch · 1 day" },
  { src: "/img/work-6.jpg", alt: "Detailer polishing a white car panel", title: "Stage-2 correction", meta: "Saloon · 2 days" },
];

export default function Work() {
  return (
    <section id="work" className="bg-white pb-20 pt-16 text-[#0b0b0c] lg:pb-28 lg:pt-24">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div>
              <p className="eyebrow dot text-[#0b0b0c]/50">06 / Recent work</p>
              <h2 className="display mt-6 max-w-[520px] text-[clamp(2rem,4vw,3.2rem)]">
                Cars that left the bay this season.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <a href="#book" className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#0b0b0c]">
              <span className="border-b border-[#0b0b0c]/25 pb-0.5 transition group-hover:border-[#0b0b0c]">
                See the full gallery
              </span>
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
          {shots.map((s, i) => (
            <Reveal key={s.src} delay={(i % 3) * 70}>
              <figure className="work-card group relative overflow-hidden rounded-[14px] bg-[#111]">
                <img src={s.src} alt={s.alt} className="aspect-[5/4] w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5">
                  <div>
                    <p className="font-display text-[13.5px] font-medium text-white">{s.title}</p>
                    <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-white/45">{s.meta}</p>
                  </div>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M3 11 11 3M11 3H5M11 3v6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
