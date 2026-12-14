const pains = [
  {
    label: "01 · Operations",
    problem: "Teams wasting hours on spreadsheets and manual workarounds.",
    cost: "Every manual handoff introduces billing errors, lost stock, and slow service.",
    shift: "Custom systems built around your exact workflow — working even offline.",
  },
  {
    label: "02 · Fragmented tools",
    problem: "Data trapped across five disconnected apps that never sync.",
    cost: "You make decisions on outdated numbers instead of live operational truth.",
    shift: "One unified platform connecting sales, inventory, students, or bookings.",
  },
  {
    label: "03 · Lost customers",
    problem: "Slow websites and clunky flows that push buyers to competitors.",
    cost: "Visitors who have to call or wait simply leave for a faster alternative.",
    shift: "Fast, self-serve digital experiences that convert on their own.",
  },
];

export function StoryProblem() {
  return (
    <section
      className="py-28 md:py-36"
      style={{ background: "var(--s-bg)" }}
      aria-labelledby="problem-title"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          <p
            className="text-xs font-medium uppercase tracking-[0.18em]"
            style={{ color: "var(--s-accent)" }}
          >
            The hidden cost
          </p>
          <h2
            id="problem-title"
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]"
            style={{ fontFamily: "var(--font-grotesk)", color: "var(--s-text)" }}
          >
            Generic software quietly costs you more than you think.
          </h2>
          <p
            className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--s-text-2)" }}
          >
            Off-the-shelf tools force your business to bend around someone else&apos;s
            assumptions. That friction compounds every single week.
          </p>
        </div>

        <ol className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
          {pains.map((item) => (
            <li
              key={item.label}
              className="flex flex-col rounded-2xl border p-8 md:p-10"
              style={{
                background: "var(--s-surface)",
                borderColor: "var(--s-border)",
              }}
            >
              <span
                className="text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--s-muted)" }}
              >
                {item.label}
              </span>
              <h3
                className="mt-6 text-xl font-medium leading-snug"
                style={{ color: "var(--s-text)" }}
              >
                {item.problem}
              </h3>
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: "var(--s-muted)" }}
              >
                {item.cost}
              </p>
              <p
                className="mt-auto border-t pt-6 text-sm leading-relaxed"
                style={{
                  borderColor: "var(--s-border)",
                  color: "var(--s-text-2)",
                  marginTop: "2rem",
                }}
              >
                <span className="font-medium" style={{ color: "var(--s-accent)" }}>
                  What changes:{" "}
                </span>
                {item.shift}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
