const steps = [
  {
    title: "Discover",
    text: "We map how your business actually operates before writing a single line of code.",
  },
  {
    title: "Prototype",
    text: "You see and approve the interactive screens before full development begins.",
  },
  {
    title: "Build",
    text: "Weekly live demos mean progress is transparent and never a surprise.",
  },
  {
    title: "Launch",
    text: "We handle deployment, data migration, and hands-on training for your staff.",
  },
  {
    title: "Support",
    text: "Updates, refinements, and fast fixes directly from the engineers who built it.",
  },
];

export function StoryProcess() {
  return (
    <section
      id="process"
      className="scroll-mt-20 py-28 md:py-36"
      style={{ background: "var(--s-bg)" }}
      aria-labelledby="process-title"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <p
            className="text-xs font-medium uppercase tracking-[0.18em]"
            style={{ color: "var(--s-accent)" }}
          >
            How we reduce risk
          </p>
          <h2
            id="process-title"
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]"
            style={{ fontFamily: "var(--font-grotesk)", color: "var(--s-text)" }}
          >
            Clear stages. Zero guesswork.
          </h2>
          <p
            className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--s-text-2)" }}
          >
            You always know what is being built, when you will see it, and what
            comes next.
          </p>
        </div>

        <ol
          className="mt-16 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-5"
          style={{
            borderColor: "var(--s-border)",
            background: "var(--s-border)",
          }}
        >
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="p-8"
              style={{ background: "var(--s-surface)" }}
            >
              <span
                className="text-xs font-medium tabular-nums"
                style={{ color: "var(--s-accent)" }}
              >
                0{i + 1}
              </span>
              <h3
                className="mt-8 text-lg font-medium"
                style={{ color: "var(--s-text)" }}
              >
                {s.title}
              </h3>
              <p
                className="mt-2.5 text-sm leading-relaxed"
                style={{ color: "var(--s-text-2)" }}
              >
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
