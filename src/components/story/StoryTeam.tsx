import Image from "next/image";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa6";
import { team } from "@/lib/team";

export function StoryTeam() {
  // Only show people with real portraits; never stock photos or placeholder links.
  const people = team
    .filter((m) => m.visibility && m.image.startsWith("/"))
    .sort((a, b) => a.orderNumber - b.orderNumber);

  if (people.length === 0) return null;

  return (
    <section
      id="team"
      className="scroll-mt-20 py-28 md:py-36"
      style={{ background: "var(--s-surface)" }}
      aria-labelledby="team-title"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p
              className="text-xs font-medium uppercase tracking-[0.18em]"
              style={{ color: "var(--s-accent)" }}
            >
              The people
            </p>
            <h2
              id="team-title"
              className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]"
              style={{ fontFamily: "var(--font-grotesk)", color: "var(--s-text)" }}
            >
              You work directly with the builders.
            </h2>
          </div>

          <Link
            href="/team"
            className="inline-flex items-center justify-center rounded-lg border px-5 py-3 text-sm font-medium transition-colors hover:border-[var(--s-accent)]"
            style={{
              borderColor: "var(--s-border)",
              color: "var(--s-text)",
              background: "var(--s-bg)",
            }}
          >
            Meet the team
          </Link>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-6 md:gap-8 lg:grid-cols-4">
          {people.map((m) => {
            const hasLinkedIn = m.linkedin.startsWith("http");
            return (
              <li key={m.id}>
                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-2xl border"
                  style={{
                    background: "var(--s-surface-2)",
                    borderColor: "var(--s-border)",
                  }}
                >
                  <Image
                    src={m.image}
                    alt={`Portrait of ${m.name}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium" style={{ color: "var(--s-text)" }}>
                      {m.name}
                    </p>
                    <p className="mt-0.5 text-sm" style={{ color: "var(--s-muted)" }}>
                      {m.role}
                    </p>
                  </div>
                  {hasLinkedIn && (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name} on LinkedIn`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors hover:text-[var(--s-accent)]"
                      style={{ color: "var(--s-text-2)" }}
                    >
                      <FaLinkedin size={18} />
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
