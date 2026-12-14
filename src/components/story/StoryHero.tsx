export function StoryHero() {
  return (
    <section
      id="top"
      className="story-dark relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050B14] px-6 pt-24 pb-20 text-white"
      aria-labelledby="hero-title"
    >
      {/* Subtle atmospheric glow + faint architectural grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 50% 35%, rgba(56,189,248,0.14), transparent 70%), radial-gradient(40% 40% at 85% 80%, rgba(14,165,233,0.08), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.45) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-300">
          Quantum Blaze &nbsp;/&nbsp; Software Engineering
        </p>

        <h1
          id="hero-title"
          className="mt-7 text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.06]"
          style={{ fontFamily: "var(--font-grotesk)" }}
        >
          Precision Software.
          <br />
          Engineered for Scale.
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Custom web platforms, mobile apps, and business systems architected
          for companies that refuse to be slowed down by off-the-shelf tools.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-lg border border-[#38bdf8]/30 bg-[#0e324a] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#134261]"
          >
            Book a Call
          </a>
          <a
            href="#work"
            className="inline-flex items-center justify-center rounded-lg border border-white/20 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5"
          >
            Explore Our Work
          </a>
        </div>

        <div className="mt-12 flex items-center justify-center gap-3 text-xs text-slate-400">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
          <span>Sri Lanka</span>
          <span aria-hidden>·</span>
          <span>Working worldwide</span>
        </div>
      </div>
    </section>
  );
}
