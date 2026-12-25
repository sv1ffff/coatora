import Reveal from "./Reveal";

const services = [
  {
    tag: "01 / PPF",
    title: "Paint Protection Film",
    copy: "Self-healing urethane film that stops rock chips, scratches and stains.",
    image: "/img/service-ppf.jpg",
    alt: "Installer squeegeeing paint protection film onto a dark car door",
  },
  {
    tag: "02 / Ceramic",
    title: "Ceramic Coating",
    copy: "A 9H nano coating for deep gloss, easy washing and lasting UV defence.",
    image: "/img/service-ceramic.jpg",
    alt: "Detailer applying ceramic coating with an applicator block",
  },
  {
    tag: "03 / Tint",
    title: "Window Tint",
    copy: "Ceramic window film that blocks heat and glare without darkening glass.",
    image: "/img/service-tint.jpg",
    alt: "Technician fitting window film to a car door glass",
  },
  {
    tag: "04 / Correction",
    title: "Paint Correction",
    copy: "Machine polishing in stages to remove swirls before protection goes on.",
    image: "/img/service-correction.jpg",
    alt: "Polishing machine correcting paint on a dark car panel",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-bone pb-20 pt-16 text-[#0b0b0c] lg:pb-28 lg:pt-24">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow dot text-center text-[#0b0b0c]/50">02 / What we do</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="display mx-auto mt-6 max-w-[640px] text-center text-[clamp(2.1rem,4.4vw,3.4rem)]">
            Four ways to keep it
            <br className="hidden sm:block" /> <span className="text-accent">showroom-new.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <a
                href="#packages"
                className="service-card group relative block aspect-[3/4.1] overflow-hidden rounded-[14px] bg-[#141416]"
              >
                <img src={s.image} alt={s.alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/45 to-transparent" />
                <span className="card-tag absolute left-3.5 top-3.5 text-white/85">{s.tag}</span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-[17px] font-medium leading-tight text-white">{s.title}</h3>
                  <p className="mt-2 text-[11.5px] leading-[1.55] text-white/60">{s.copy}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex justify-center">
            <a
              href="#packages"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0e0e10] px-6 py-3.5 text-[13px] font-medium text-white transition hover:bg-[#1c1c20]"
            >
              Explore All Services
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
