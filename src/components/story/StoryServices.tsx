import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "POS & billing systems",
    text: "Fast checkout, batch tracking, and expiry alerts built to keep running even when the internet drops.",
    href: "/pos-system",
  },
  {
    title: "Web applications",
    text: "Internal dashboards, portals, and operations platforms designed around your team's actual workflow.",
    href: "/web-apps",
  },
  {
    title: "Mobile apps",
    text: "iOS and Android apps engineered from a single, maintainable codebase for speed and reliability.",
    href: "/mobile-apps",
  },
  {
    title: "Business websites",
    text: "High-converting company sites and online stores structured for clarity, speed, and search visibility.",
    href: "/websites",
  },
  {
    title: "SaaS products",
    text: "Multi-tenant software products taken from initial architecture to subscription-ready launch.",
    href: "/saas-development",
  },
];

export function StoryServices() {
  return (
    <section
      id="services"
      className="scroll-mt-20 py-28 md:py-36"
      style={{ background: "var(--s-surface)" }}
      aria-labelledby="services-title"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p
            className="text-xs font-medium uppercase tracking-[0.18em]"
            style={{ color: "var(--s-accent)" }}
          >
            Capabilities
          </p>
          <h2
            id="services-title"
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]"
            style={{ fontFamily: "var(--font-grotesk)", color: "var(--s-text)" }}
          >
            One dedicated team, from blueprint to launch.
          </h2>
          <p
            className="mt-6 max-w-md text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--s-text-2)" }}
          >
            Design, engineering, and ongoing support under one roof — so nothing
            gets lost between disconnected contractors.
          </p>
        </div>

        <ul className="border-t" style={{ borderColor: "var(--s-border)" }}>
          {services.map((s) => (
            <li
              key={s.href}
              className="border-b"
              style={{ borderColor: "var(--s-border)" }}
            >
              <Link
                href={s.href}
                className="group flex items-start justify-between gap-6 py-8"
              >
                <div>
                  <h3
                    className="text-xl font-medium transition-colors group-hover:text-[var(--s-accent)] md:text-2xl"
                    style={{ color: "var(--s-text)" }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="mt-2.5 max-w-xl text-sm leading-relaxed sm:text-base"
                    style={{ color: "var(--s-text-2)" }}
                  >
                    {s.text}
                  </p>
                </div>
                <ArrowUpRight
                  size={22}
                  aria-hidden
                  className="mt-1 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  style={{ color: "var(--s-accent)" }}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
