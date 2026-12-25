"use client";

import { useState } from "react";

const packages = ["Essential — ceramic", "Signature — full-front PPF", "Track — full body + tint", "Not sure yet"];

type Status = "idle" | "sending" | "done";

export default function Booking() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [summary, setSummary] = useState({ name: "", car: "" });

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const car = String(data.get("car") || "").trim();

    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Please add your name.";
    if (phone.replace(/\D/g, "").length < 8) next.phone = "Add a number we can reach you on.";
    if (car.length < 3) next.car = "Tell us the car, so we can quote it right.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    window.setTimeout(() => {
      setSummary({ name: name.split(" ")[0], car });
      setStatus("done");
      form.reset();
    }, 700);
  }

  return (
    <section id="book" className="relative overflow-hidden bg-[#0a0a0c] pb-20 pt-16 lg:pb-24 lg:pt-24">
      <div className="pointer-events-none absolute inset-0 grain" />
      <div
        className="pointer-events-none absolute -right-[18%] top-[-30%] h-[520px] w-[520px] rounded-full opacity-70 blur-[90px]"
        style={{ background: "radial-gradient(circle, rgba(255,77,22,0.5), rgba(255,77,22,0) 70%)" }}
      />
      <div className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <p className="eyebrow dot text-white/45">08 / Book a bay</p>
            <h2 className="display mt-6 max-w-[460px] text-[clamp(2rem,4vw,3.2rem)] text-white">
              Tell us the car. We&apos;ll hold a bay.
            </h2>
            <p className="mt-5 max-w-[380px] text-[13.5px] leading-[1.75] text-white/50">
              Send the details and we reply on WhatsApp within one working hour with the exact
              scope, price and the day your car goes in.
            </p>

            <dl className="mt-10 space-y-5 border-t border-white/10 pt-8">
              <div className="flex items-start gap-3.5">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="mt-0.5 shrink-0" aria-hidden="true">
                  <path d="M10 18s6-5.1 6-9.4A6 6 0 0 0 4 8.6C4 12.9 10 18 10 18Z" stroke="#ff7a45" strokeWidth="1.3" />
                  <circle cx="10" cy="8.5" r="2.1" stroke="#ff7a45" strokeWidth="1.3" />
                </svg>
                <div>
                  <dt className="eyebrow text-white/40">Studio</dt>
                  <dd className="mt-1.5 text-[13px] text-white/75">El Geish Road, Damietta · Egypt</dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="mt-0.5 shrink-0" aria-hidden="true">
                  <circle cx="10" cy="10" r="7.5" stroke="#ff7a45" strokeWidth="1.3" />
                  <path d="M10 6v4.3l2.8 1.7" stroke="#ff7a45" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
                <div>
                  <dt className="eyebrow text-white/40">Hours</dt>
                  <dd className="mt-1.5 text-[13px] text-white/75">Sat–Thu, 9:00 — 19:00 · Friday closed</dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="mt-0.5 shrink-0" aria-hidden="true">
                  <path d="M4.2 2.8 7 2.2l1.5 3.3-1.7 1.6c.9 1.9 2.4 3.4 4.3 4.3l1.6-1.7 3.3 1.5-.6 2.8c-.1.6-.7 1.1-1.3 1C8.5 14.2 3.8 9.5 3.2 4.1c-.1-.6.4-1.2 1-1.3" stroke="#ff7a45" strokeWidth="1.3" strokeLinejoin="round" />
                </svg>
                <div>
                  <dt className="eyebrow text-white/40">Call / WhatsApp</dt>
                  <dd className="mt-1.5 text-[13px] text-white/75">+20 100 000 0000</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="glass rounded-[18px] p-5 sm:p-7">
            {status === "done" ? (
              <div className="flex h-full min-h-[420px] flex-col items-start justify-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-accent">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12.5 10 17.5 19 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="display mt-6 text-[1.9rem] text-white">Bay requested.</h3>
                <p className="mt-3 max-w-[320px] text-[13.5px] leading-[1.7] text-white/55">
                  Thanks{summary.name ? `, ${summary.name}` : ""} — we have your details
                  {summary.car ? ` for the ${summary.car}` : ""}. We&apos;ll confirm the slot on
                  WhatsApp within one working hour.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[12.5px] font-medium text-white/80 transition hover:border-white/30 hover:text-white"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="name">Name</label>
                    <input id="name" name="name" className="field" placeholder="Your name" autoComplete="name" />
                    {errors.name && <p className="mt-1.5 text-[11px] text-accent-soft">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="field-label" htmlFor="phone">WhatsApp</label>
                    <input id="phone" name="phone" className="field" placeholder="+20 1XX XXX XXXX" inputMode="tel" autoComplete="tel" />
                    {errors.phone && <p className="mt-1.5 text-[11px] text-accent-soft">{errors.phone}</p>}
                  </div>
                </div>

                <div className="mt-4">
                  <label className="field-label" htmlFor="car">Car</label>
                  <input id="car" name="car" className="field" placeholder="Make, model, year" />
                  {errors.car && <p className="mt-1.5 text-[11px] text-accent-soft">{errors.car}</p>}
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="package">Package</label>
                    <select id="package" name="package" className="field" defaultValue={packages[1]}>
                      {packages.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="field-label" htmlFor="date">Preferred day</label>
                    <input id="date" name="date" type="date" className="field" />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="field-label" htmlFor="notes">Anything we should know</label>
                  <textarea id="notes" name="notes" rows={3} className="field resize-none" placeholder="Existing chips, previous film, ceramic already applied…" />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-[13.5px] font-medium text-white transition hover:bg-[#ff5c2a] disabled:opacity-70"
                >
                  {status === "sending" ? "Sending…" : "Request a bay"}
                  {status !== "sending" && (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
                <p className="mt-3 text-center text-[10.5px] leading-relaxed text-white/30">
                  No deposit online. We confirm the slot and the scope first.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
