export default function Hero() {
  return (
    <section id="top" className="relative isolate z-10 lg:min-h-[760px]">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 hero-bg" />
        <div className="absolute inset-0 grain" />
      </div>

      <div className="relative mx-auto w-full max-w-[1320px] px-5 pt-[104px] sm:px-8 lg:pt-[132px]">
        <div className="relative z-10 max-w-[600px]">
          <p className="eyebrow dot text-white/70">Ceramic · PPF · Tint Studio</p>

          <h1 className="display mt-6 text-[clamp(2.9rem,7.2vw,4.85rem)]">
            <span className="text-accent-soft">Shine,</span> sealed
            <br />
            for years.
          </h1>

          <p className="mt-6 max-w-[420px] text-[14.5px] leading-[1.7] text-white/60">
            Studio-grade ceramic coating, paint protection film and window tint — installed by
            certified technicians and backed by real warranties.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#book"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[13.5px] font-medium text-white transition hover:bg-[#ff5c2a]"
            >
              Book Your Detail
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#packages"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-[13.5px] font-medium text-white/85 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              View Packages
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="mt-11 flex items-center gap-3.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-md">
              <svg width="11" height="12" viewBox="0 0 12 13" fill="none" aria-hidden="true">
                <path d="M1.5 1.4 4 1l1.2 2.6L4 5c.5 1.4 1.6 2.5 3 3l1.4-1.2L11 8l-.4 2.5c-.1.6-.7 1-1.3.9C5.1 10.8 2.2 7.9 1.6 3.4c-.1-.6.3-1.2.9-1.3" fill="#fff" />
              </svg>
            </span>
            <div>
              <p className="eyebrow text-white/40">Watch the process</p>
              <p className="mt-1.5 text-[12.5px] text-white/70">Full-front PPF install · 2:14</p>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:absolute lg:right-8 lg:top-[112px] lg:mt-0">
          <div className="glass flex w-full max-w-[320px] items-center gap-3.5 rounded-2xl p-3.5 lg:w-[320px]">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <rect x="2.5" y="4" width="15" height="13.5" rx="2.5" stroke="#fff" strokeWidth="1.4" />
                <path d="M6.5 2v3.5M13.5 2v3.5M2.5 8.5h15" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="eyebrow text-white/45">Next open bay</p>
              <p className="mt-1.5 font-display text-[15px] font-medium text-white">Monday, 28 Dec</p>
              <p className="mt-0.5 text-[11.5px] text-white/45">3 bays left this week</p>
            </div>
            <a
              href="#book"
              aria-label="Book the next open bay"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent transition hover:bg-[#ff5c2a]"
            >
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* mobile car */}
      <div className="relative mx-auto mt-10 w-full max-w-[620px] px-3 lg:hidden">
        <div className="relative">
          <img
            src="/img/hero-car.webp"
            alt="Silver sports coupe coated with ceramic and wrapped in paint protection film"
            className="w-full"
            width={1700}
            height={633}
          />
          <span className="card-tag absolute left-[44%] top-[14%] text-white/80">Self-healing PPF</span>
          <span className="card-tag absolute bottom-[26%] left-[16%] text-white/80">40% heat-rejection tint</span>
        </div>
      </div>

      {/* desktop car */}
      <div className="pointer-events-none absolute bottom-[-64px] right-[-2%] hidden w-[57%] max-w-[900px] lg:block">
        <div className="relative">
          <img
            src="/img/hero-car.webp"
            alt="Silver sports coupe coated with ceramic and wrapped in paint protection film"
            className="w-full drop-shadow-[0_40px_70px_rgba(0,0,0,0.6)]"
            width={1700}
            height={633}
          />
          <span className="card-tag absolute left-[47%] top-[13%] text-white/80">Self-healing PPF</span>
          <span className="card-tag absolute bottom-[30%] left-[20%] text-white/80">40% heat-rejection tint</span>
          <span className="card-tag absolute right-[6%] top-[-6%] hidden text-white/70 xl:inline-flex">
            PPF ceramic hardness
          </span>
        </div>
      </div>
    </section>
  );
}
