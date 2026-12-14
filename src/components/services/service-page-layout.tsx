import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";
import { StoryNav } from "@/components/story/StoryNav";
import { StoryFooter } from "@/components/story/StoryFooter";
import { projects } from "@/lib/projects";
import type { ServiceData } from "@/lib/service-data";

interface ServicePageLayoutProps {
  data: ServiceData;
}

export function ServicePageLayout({ data }: ServicePageLayoutProps) {
  const relatedProjects = projects.filter(
    (p) => p.active && data.relatedProjectSlugs.includes(p.slug)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.title,
    description: data.description,
    provider: {
      "@type": "Organization",
      name: "Quantum Blaze",
      url: "https://quantumblaze.lk",
    },
    serviceType: data.title,
  };

  return (
    <div className="story min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <StoryNav />

      <main>
        {/* Dark Hero */}
        <section className="story-dark relative overflow-hidden bg-[#050B14] px-6 pt-36 pb-24 text-white md:px-10 md:pt-44 md:pb-28">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(55% 45% at 50% 25%, rgba(56,189,248,0.12), transparent 70%)",
            }}
          />
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
              Services &nbsp;/&nbsp; {data.title}
            </p>
            <h1
              className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]"
              style={{ fontFamily: "var(--font-grotesk)" }}
            >
              {data.headline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {data.description}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#38bdf8]/30 bg-[#0e324a] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#134261]"
              >
                Book a Call <ArrowRight size={16} aria-hidden />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5"
              >
                See Our Work
              </Link>
            </div>
          </div>
        </section>

        {/* The Challenge (Light) */}
        {data.problems.length > 0 && (
          <section
            className="py-24 md:py-28"
            style={{ background: "var(--s-bg)" }}
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="max-w-2xl">
                <p
                  className="text-xs font-medium uppercase tracking-[0.18em]"
                  style={{ color: "var(--s-accent)" }}
                >
                  The Challenge
                </p>
                <h2
                  className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
                  style={{
                    fontFamily: "var(--font-grotesk)",
                    color: "var(--s-text)",
                  }}
                >
                  What slows teams down today.
                </h2>
              </div>

              <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {data.problems.map((problem, i) => (
                  <div
                    key={problem.title}
                    className="rounded-2xl border p-7"
                    style={{
                      background: "var(--s-surface)",
                      borderColor: "var(--s-border)",
                    }}
                  >
                    <span
                      className="text-xs font-medium tabular-nums"
                      style={{ color: "var(--s-accent)" }}
                    >
                      0{i + 1}
                    </span>
                    <h3
                      className="mt-5 text-lg font-medium"
                      style={{ color: "var(--s-text)" }}
                    >
                      {problem.title}
                    </h3>
                    <p
                      className="mt-2.5 text-sm leading-relaxed"
                      style={{ color: "var(--s-text-2)" }}
                    >
                      {problem.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* What We Deliver (Light Tinted) */}
        {data.features.length > 0 && (
          <section
            className="py-24 md:py-28"
            style={{ background: "var(--s-surface)" }}
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="max-w-2xl">
                <p
                  className="text-xs font-medium uppercase tracking-[0.18em]"
                  style={{ color: "var(--s-accent)" }}
                >
                  What We Deliver
                </p>
                <h2
                  className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
                  style={{
                    fontFamily: "var(--font-grotesk)",
                    color: "var(--s-text)",
                  }}
                >
                  Engineered around your operations.
                </h2>
              </div>

              <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-2xl border p-8"
                    style={{
                      background: "var(--s-bg)",
                      borderColor: "var(--s-border)",
                    }}
                  >
                    <CheckCircle2
                      size={20}
                      aria-hidden
                      style={{ color: "var(--s-accent)" }}
                    />
                    <h3
                      className="mt-5 text-lg font-medium"
                      style={{ color: "var(--s-text)" }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="mt-2.5 text-sm leading-relaxed"
                      style={{ color: "var(--s-text-2)" }}
                    >
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Work (Light) */}
        {relatedProjects.length > 0 && (
          <section
            className="py-24 md:py-28"
            style={{ background: "var(--s-bg)" }}
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p
                    className="text-xs font-medium uppercase tracking-[0.18em]"
                    style={{ color: "var(--s-accent)" }}
                  >
                    Proof in Production
                  </p>
                  <h2
                    className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
                    style={{
                      fontFamily: "var(--font-grotesk)",
                      color: "var(--s-text)",
                    }}
                  >
                    Related projects
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="text-sm font-medium hover:underline"
                  style={{ color: "var(--s-accent)" }}
                >
                  View all projects →
                </Link>
              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--s-accent)]"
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
                        alt={project.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-7">
                      <p
                        className="text-xs font-medium uppercase tracking-wider"
                        style={{ color: "var(--s-muted)" }}
                      >
                        {project.subtitle}
                      </p>
                      <h3
                        className="mt-2 flex items-center justify-between gap-2 text-lg font-medium"
                        style={{ color: "var(--s-text)" }}
                      >
                        {project.title}
                        <ArrowUpRight
                          size={18}
                          aria-hidden
                          style={{ color: "var(--s-accent)" }}
                        />
                      </h3>
                      <p
                        className="mt-2 line-clamp-2 text-sm leading-relaxed"
                        style={{ color: "var(--s-text-2)" }}
                      >
                        {project.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Service FAQ (Light Tinted) */}
        {data.faqs.length > 0 && (
          <section
            className="py-24 md:py-28"
            style={{ background: "var(--s-surface)" }}
          >
            <div className="mx-auto max-w-3xl px-6 md:px-10">
              <p
                className="text-xs font-medium uppercase tracking-[0.18em]"
                style={{ color: "var(--s-accent)" }}
              >
                Common Questions
              </p>
              <h2
                className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
                style={{
                  fontFamily: "var(--font-grotesk)",
                  color: "var(--s-text)",
                }}
              >
                Frequently asked
              </h2>

              <div className="mt-10 space-y-3">
                {data.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border p-6"
                    style={{
                      background: "var(--s-bg)",
                      borderColor: "var(--s-border)",
                    }}
                  >
                    <summary
                      className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium"
                      style={{ color: "var(--s-text)" }}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        aria-hidden
                        className="shrink-0 transition-transform duration-200 group-open:rotate-180"
                        style={{ color: "var(--s-muted)" }}
                      />
                    </summary>
                    <p
                      className="mt-4 text-sm leading-relaxed sm:text-base"
                      style={{ color: "var(--s-text-2)" }}
                    >
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Dark Consultation Band */}
        <section
          className="story-dark py-24"
          style={{ background: "var(--s-bg)" }}
        >
          <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
            <h2
              className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-grotesk)" }}
            >
              Ready to plan your {data.title.toLowerCase()}?
            </h2>
            <p className="mt-4 text-base text-slate-300">
              Book a free discovery call. No obligation — just clarity on scope,
              timeline, and architecture.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#38bdf8]/30 bg-[#0e324a] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#134261]"
              >
                Book a Call <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <StoryFooter />
    </div>
  );
}
