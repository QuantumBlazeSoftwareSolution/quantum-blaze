import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaEnvelope, FaLinkedin } from "react-icons/fa6";
import { StoryNav } from "@/components/story/StoryNav";
import { StoryFooter } from "@/components/story/StoryFooter";
import { type TeamMember } from "@/lib/data";

export function TeamContent({ members }: { members: TeamMember[] }) {
  const people = members
    .filter((m) => m.visibility !== false && m.image.startsWith("/"))
    .sort((a, b) => a.orderNumber - b.orderNumber);

  return (
    <div className="story min-h-screen">
      <StoryNav />

      {/* Compact Dark Hero */}
      <section className="story-dark relative overflow-hidden bg-[#050B14] px-6 pt-36 pb-20 text-white md:px-10 md:pt-44 md:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 45% at 50% 25%, rgba(56,189,248,0.12), transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
            The Team
          </p>
          <h1
            className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            The people behind Quantum Blaze.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            No account managers in the middle. You work directly with the
            engineers and creators designing and shipping your product.
          </p>
        </div>
      </section>

      {/* Light Theme People Grid */}
      <main className="py-24 md:py-32" style={{ background: "var(--s-bg)" }}>
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {people.map((member) => {
              const hasLinkedIn = member.linkedin.startsWith("http");
              return (
                <article
                  key={member.id}
                  className="flex flex-col overflow-hidden rounded-2xl border"
                  style={{
                    background: "var(--s-surface)",
                    borderColor: "var(--s-border)",
                  }}
                >
                  <div
                    className="relative aspect-[4/5] w-full overflow-hidden"
                    style={{ background: "var(--s-surface-2)" }}
                  >
                    <Image
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2
                        className="text-lg font-semibold"
                        style={{
                          fontFamily: "var(--font-grotesk)",
                          color: "var(--s-text)",
                        }}
                      >
                        {member.name}
                      </h2>
                      <p
                        className="mt-0.5 text-sm font-medium"
                        style={{ color: "var(--s-accent)" }}
                      >
                        {member.role}
                      </p>
                      <p
                        className="mt-3 text-sm leading-relaxed"
                        style={{ color: "var(--s-text-2)" }}
                      >
                        {member.bio}
                      </p>
                    </div>

                    <div
                      className="mt-5 flex items-center gap-2 border-t pt-4"
                      style={{ borderColor: "var(--s-border)" }}
                    >
                      {hasLinkedIn && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on LinkedIn`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--s-accent)] hover:text-[var(--s-accent)]"
                          style={{
                            borderColor: "var(--s-border)",
                            color: "var(--s-text-2)",
                          }}
                        >
                          <FaLinkedin size={15} />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          aria-label={`Email ${member.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--s-accent)] hover:text-[var(--s-accent)]"
                          style={{
                            borderColor: "var(--s-border)",
                            color: "var(--s-text-2)",
                          }}
                        >
                          <FaEnvelope size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Consultation CTA */}
          <div
            className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 md:flex-row md:items-center md:p-12"
            style={{
              background: "var(--s-surface)",
              borderColor: "var(--s-border)",
            }}
          >
            <div>
              <h2
                className="text-2xl font-semibold tracking-tight"
                style={{
                  fontFamily: "var(--font-grotesk)",
                  color: "var(--s-text)",
                }}
              >
                Want to work directly with our team?
              </h2>
              <p
                className="mt-2 text-sm sm:text-base"
                style={{ color: "var(--s-text-2)" }}
              >
                Book a free 20-minute discovery call to talk through your
                project.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0e324a] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#134261]"
            >
              Book a Call <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </main>

      <StoryFooter />
    </div>
  );
}
