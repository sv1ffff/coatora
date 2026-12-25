import Reveal from "./Reveal";

const reviews = [
  {
    quote:
      "They found two chips I had never noticed and filmed them before the full front went on. Four months later the bonnet still looks wet.",
    name: "Karim A.",
    car: "Porsche 718 · Signature",
  },
  {
    quote:
      "The tint is the first one I have had that actually keeps the cabin cool in August traffic. No purple, no bubbling.",
    name: "Nour H.",
    car: "BMW 3 Series · Ceramic tint",
  },
  {
    quote:
      "Photo log every evening, one technician from start to finish, and they walked me around the car for twenty minutes at pickup.",
    name: "Ahmed S.",
    car: "Audi Q5 · Track",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-ink pb-20 pt-16 lg:pb-28 lg:pt-24">
      <div className="pointer-events-none absolute inset-0 grain" />
      <div className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div>
              <p className="eyebrow dot text-white/45">07 / Reviews</p>
              <h2 className="display mt-6 max-w-[480px] text-[clamp(2rem,4vw,3.1rem)] text-white">
                Owners who check their paint in the sun.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="flex items-center gap-4">
              <p className="display text-[2.6rem] text-white">
                4.9<span className="text-accent">/5</span>
              </p>
              <div>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M6 0.8 7.5 4.1l3.6.4-2.7 2.4.8 3.5L6 8.7l-3.2 1.7.8-3.5L.9 4.5l3.6-.4L6 .8Z" fill="#ff4d16" />
                    </svg>
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.12em] text-white/40">
                  From 860+ verified reviews
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 80}>
              <figure className="glass flex h-full flex-col justify-between rounded-[16px] p-6">
                <div>
                  <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
                    <path d="M0 16V9.2C0 4.1 3 1 8 0l.8 2.3C6.2 3 4.8 4.6 4.6 7H8v9H0Zm13 0V9.2C13 4.1 16 1 21 0l.8 2.3C19.2 3 17.8 4.6 17.6 7H21v9h-8Z" fill="#ff4d16" fillOpacity="0.9" />
                  </svg>
                  <blockquote className="mt-5 text-[13.5px] leading-[1.75] text-white/75">
                    {r.quote}
                  </blockquote>
                </div>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 font-display text-[11px] font-medium text-white">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-[12.5px] font-medium text-white">{r.name}</p>
                    <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-white/40">{r.car}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
