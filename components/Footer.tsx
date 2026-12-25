export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08080a] pb-10 pt-14">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5" aria-label="Coatora home">
              <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-accent">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M17.2 7.4a6.2 6.2 0 1 0 0 9.2" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-display text-[17px] font-medium tracking-[-0.02em] text-white">coatora</span>
            </a>
            <p className="mt-5 max-w-[280px] text-[12.5px] leading-[1.7] text-white/40">
              Ceramic coating, paint protection film and window tint. One bay, one technician, one
              standard.
            </p>
            <div className="mt-6 flex gap-2.5">
              <a href="#book" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full border border-white/12 text-white/60 transition hover:border-white/30 hover:text-white">
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="15" height="15" rx="4.5" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="14.2" cy="5.8" r="0.9" fill="currentColor" />
                </svg>
              </a>
              <a href="#book" aria-label="WhatsApp" className="grid h-9 w-9 place-items-center rounded-full border border-white/12 text-white/60 transition hover:border-white/30 hover:text-white">
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M10 2.5a7.4 7.4 0 0 0-6.3 11.3L2.6 17.4l3.7-1a7.4 7.4 0 1 0 3.7-13.9Z" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M7.4 6.8c.3-.6.7-.6 1-.5.3.1.6 1 .7 1.3.1.3-.2.6-.4.8-.1.2-.2.3 0 .6.4.6 1 1.1 1.7 1.4.3.1.4.1.6-.1.2-.2.5-.5.8-.4.3.1 1 .5 1.1.8.1.3-.1.9-.5 1.1-.5.3-1.4.4-2.6-.2-1.4-.7-2.4-1.8-2.8-2.6-.4-.8-.2-1.6.4-2.2Z" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-white/30">Services</p>
            <ul className="mt-4 space-y-2.5">
              {["Paint Protection Film", "Ceramic Coating", "Window Tint", "Paint Correction"].map((l) => (
                <li key={l}>
                  <a href="#services" className="text-[12.5px] text-white/55 transition hover:text-white">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/30">Studio</p>
            <ul className="mt-4 space-y-2.5">
              {[
                ["About", "#why"],
                ["Packages", "#packages"],
                ["Recent work", "#work"],
                ["Reviews", "#reviews"],
              ].map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="text-[12.5px] text-white/55 transition hover:text-white">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/30">Visit</p>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/55">
              <li>El Geish Road, Damietta</li>
              <li>Sat–Thu, 9:00 — 19:00</li>
              <li>+20 100 000 0000</li>
              <li>
                <a href="#book" className="transition hover:text-white">hello@coatora.studio</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-white/30">© 2026 Coatora Studio. All rights reserved.</p>
          <p className="text-[11px] text-white/25">Concept design project — Coatora is a fictional studio.</p>
        </div>
      </div>
    </footer>
  );
}
