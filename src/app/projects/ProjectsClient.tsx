import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StoryNav } from "@/components/story/StoryNav";
import { StoryFooter } from "@/components/story/StoryFooter";
import { type Project } from "@/lib/projects";

export function ProjectsClient({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;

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
            Selected Work
          </p>
          <h1
            className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            Built, shipped, and trusted in production.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Custom software, web platforms, and mobile systems built around real
            operational workflows.
          </p>
        </div>
      </section>

      {/* Light Theme Editorial Bento Portfolio */}
      <main
        className="py-24 md:py-32"
        style={{ background: "var(--s-bg)" }}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {lead && (
            <Link
              href={`/projects/${lead.slug}`}
              className="group mb-8 grid overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--s-accent)] lg:grid-cols-2"
              style={{
                background: "var(--s-surface)",
                borderColor: "var(--s-border)",
              }}
            >
              <div
                className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:min-h-[380px]"
                style={{ background: "var(--s-surface-2)" }}
              >
                <Image
                  src={lead.imageUrl}
                  alt={`${lead.title} — ${lead.subtitle}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-between p-8 md:p-12">
                <div>
                  <p
                    className="text-xs font-medium uppercase tracking-wider"
                    style={{ color: "var(--s-muted)" }}
                  >
                    {lead.subtitle}
                  </p>
                  <h2
                    className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                    style={{
                      fontFamily: "var(--font-grotesk)",
                      color: "var(--s-text)",
                    }}
                  >
                    {lead.title}
                  </h2>
                  <p
                    className="mt-4 text-sm leading-relaxed sm:text-base"
                    style={{ color: "var(--s-text-2)" }}
                  >
                    {lead.description}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between gap-4 border-t pt-6" style={{ borderColor: "var(--s-border)" }}>
                  <div className="flex flex-wrap gap-2">
                    {lead.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border px-3 py-1 text-xs"
                        style={{
                          borderColor: "var(--s-border)",
                          color: "var(--s-muted)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium"
                    style={{ color: "var(--s-accent)" }}
                  >
                    Case study <ArrowUpRight size={16} aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
              {rest.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--s-accent)]"
                  style={{
                    background: "var(--s-surface)",
                    borderColor: "var(--s-border)",
                  }}
                >
                  <div
                    className="relative aspect-[16/10] w-full overflow-hidden"
                    style={{ background: "var(--s-surface-2)" }}
                  >
                    <Image
                      src={project.imageUrl}
                      alt={`${project.title} — ${project.subtitle}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <p
                        className="text-xs font-medium uppercase tracking-wider"
                        style={{ color: "var(--s-muted)" }}
                      >
                        {project.subtitle}
                      </p>
                      <h2
                        className="mt-2 flex items-center justify-between gap-3 text-xl font-medium"
                        style={{ color: "var(--s-text)" }}
                      >
                        {project.title}
                        <ArrowUpRight
                          size={18}
                          aria-hidden
                          className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          style={{ color: "var(--s-accent)" }}
                        />
                      </h2>
                      <p
                        className="mt-3 line-clamp-3 text-sm leading-relaxed"
                        style={{ color: "var(--s-text-2)" }}
                      >
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border px-2.5 py-0.5 text-xs"
                          style={{
                            borderColor: "var(--s-border)",
                            color: "var(--s-muted)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Calm Consultation CTA */}
          <div
            className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 md:flex-row md:items-center md:p-12"
            style={{
              background: "var(--s-surface)",
              borderColor: "var(--s-border)",
            }}
          >
            <div>
              <h2
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
                style={{
                  fontFamily: "var(--font-grotesk)",
                  color: "var(--s-text)",
                }}
              >
                Have a similar system in mind?
              </h2>
              <p
                className="mt-2 max-w-xl text-sm sm:text-base"
                style={{ color: "var(--s-text-2)" }}
              >
                Tell us what your team needs. We&apos;ll give you honest clarity on
                scope, architecture, and timeline.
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
