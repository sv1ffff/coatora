"use client";

import { useEffect, useState } from "react";

const services = [
  { label: "Paint Protection Film", href: "#services" },
  { label: "Ceramic Coating", href: "#services" },
  { label: "Window Tint", href: "#services" },
  { label: "Paint Correction", href: "#services" },
];

const packages = [
  { label: "Essential", href: "#packages" },
  { label: "Signature", href: "#packages" },
  { label: "Track", href: "#packages" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled || menu
            ? "border-b border-white/10 bg-[#08080a]/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[74px] w-full max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Coatora home">
            <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-accent">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M17.2 7.4a6.2 6.2 0 1 0 0 9.2"
                  stroke="#fff"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="font-display text-[17px] font-medium tracking-[-0.02em] text-white">
              coatora
            </span>
          </a>

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-2 py-1.5 backdrop-blur-md lg:flex">
            <a
              href="#top"
              className="rounded-full px-4 py-2 text-[13px] text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              Home
            </a>
            <a
              href="#why"
              className="rounded-full px-4 py-2 text-[13px] text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              About
            </a>
            <div
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <a
                href="#services"
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                Services
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M3 4.5 6 7.5l3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </a>
              <div
                className={`absolute left-1/2 top-full w-[240px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                  open ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                <div className="rounded-2xl border border-white/10 bg-[#0c0c0e]/95 p-2 shadow-2xl backdrop-blur-xl">
                  {services.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="block rounded-xl px-3 py-2.5 text-[13px] text-white/70 transition hover:bg-white/[0.07] hover:text-white"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div
              className="relative"
              onMouseEnter={() => setMenu(true)}
              onMouseLeave={() => setMenu(false)}
            >
              <a
                href="#packages"
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                Packages
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M3 4.5 6 7.5l3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </a>
              <div
                className={`absolute left-1/2 top-full w-[200px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                  menu ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                <div className="rounded-2xl border border-white/10 bg-[#0c0c0e]/95 p-2 shadow-2xl backdrop-blur-xl">
                  {packages.map((p) => (
                    <a
                      key={p.label}
                      href={p.href}
                      className="block rounded-xl px-3 py-2.5 text-[13px] text-white/70 transition hover:bg-white/[0.07] hover:text-white"
                    >
                      {p.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <a
              href="#book"
              className="rounded-full px-4 py-2 text-[13px] text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#book"
              className="group hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#ff5c2a] sm:inline-flex"
            >
              Book a Detail
              <svg
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path d="M3 11 11 3M11 3H5M11 3v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <button
              type="button"
              onClick={() => setMenu((v) => !v)}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
            >
              <div className="relative h-3 w-4">
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-white transition-all duration-300 ${
                    menu ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-[1.5px] w-4 bg-white transition-all duration-300 ${
                    menu ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-white transition-all duration-300 ${
                    menu ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`overflow-hidden border-b border-white/10 bg-[#08080a]/98 backdrop-blur-xl transition-[max-height,opacity] duration-500 lg:hidden ${
          menu ? "max-h-[560px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-1 px-5 pb-8 pt-3 sm:px-8">
          {[
            ["Home", "#top"],
            ["About", "#why"],
            ["Services", "#services"],
            ["Packages", "#packages"],
            ["Recent work", "#work"],
            ["Reviews", "#reviews"],
            ["Contact", "#book"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenu(false)}
              className="flex items-center justify-between border-b border-white/[0.07] py-3.5 text-[15px] text-white/80"
            >
              {label}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 11 11 3M11 3H5M11 3v6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="text-white/30" />
              </svg>
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setMenu(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-[14px] font-medium text-white"
          >
            Book a Detail
          </a>
        </div>
      </div>
    </header>
  );
}
