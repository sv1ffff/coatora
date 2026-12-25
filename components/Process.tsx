import Reveal from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Inspect & measure",
    copy: "Paint depth is read on every panel and defects are mapped before anything touches the car.",
  },
  {
    n: "02",
    title: "Decontaminate",
    copy: "Two-stage wash, iron removal and clay — then a panel-wipe so coatings can actually bond.",
  },
  {
    n: "03",
    title: "Install in the bay",
    copy: "Dust-controlled bay, filtered air, plotted film. One car in the studio at a time.",
  },
  {
    n: "04",
    title: "Cure & inspect",
    copy: "Twenty-four hours under studio lights, then a walkaround with you before handover.",
  },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-16 lg:pb-28 lg:pt-24">
      <div className="pointer-events-none absolute inset-0 grain" />
      <div className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div>
              <p className="eyebrow dot text-white/45">04 / The process</p>
              <h2 className="display mt-6 max-w-[560px] text-[clamp(2rem,3.9vw,3.1rem)] text-white">
                Four days in one bay, under the same lights.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[330px] text-[13.5px] leading-[1.75] text-white/50">
              No subcontracting, no car parked outside overnight. You get photos at every stage and
              one technician who owns the job from intake to handover.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[16px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 70}>
              <div className="h-full bg-[#0b0b0d] p-6 transition-colors duration-300 hover:bg-[#121215]">
                <p className="font-display text-[13px] font-medium tracking-[0.1em] text-accent">{s.n}</p>
                <h3 className="mt-6 font-display text-[17px] font-medium text-white">{s.title}</h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.65] text-white/45">{s.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={60}>
          <div className="relative mt-6 overflow-hidden rounded-[16px]">
            <img
              src="/img/studio-film.jpg"
              alt="Technicians fitting paint protection film inside the Coatora studio bay"
              className="h-[280px] w-full object-cover sm:h-[360px]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/85 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="eyebrow text-white/50">The bay</p>
                <p className="mt-2 max-w-[380px] text-[14px] text-white/85">
                  Filtered air, 6,500 K lighting, and a floor you could eat off.
                </p>
              </div>
              <span className="card-tag text-white/80">Damietta · Egypt</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
