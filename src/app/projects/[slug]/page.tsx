"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
  X,
} from "lucide-react";
import { StoryNav } from "@/components/story/StoryNav";
import { StoryFooter } from "@/components/story/StoryFooter";
import { projects, type Screenshot } from "@/lib/projects";

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const project = projects.find((p) => p.slug === slug);
  const [activeShot, setActiveShot] = useState<Screenshot | null>(null);

  useEffect(() => {
    if (!activeShot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveShot(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeShot]);

  if (!project) {
    return (
      <div className="story min-h-screen">
        <StoryNav />
        <main className="story-dark flex min-h-[70vh] flex-col items-center justify-center bg-[#050B14] px-6 text-center text-white">
          <h1
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            Project not found
          </h1>
          <p className="mt-3 text-slate-300">
            The case study you are looking for is not available.
          </p>
          <Link
            href="/projects"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#0e324a] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#134261]"
          >
            <ArrowLeft size={16} aria-hidden /> Back to Projects
          </Link>
        </main>
        <StoryFooter />
      </div>
    );
  }

  const related = projects
    .filter((p) => p.active && p.slug !== project.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    image: project.imageUrl || "https://quantumblaze.lk/original-logo.png",
    creator: {
      "@type": "Organization",
      name: "Quantum Blaze",
      url: "https://quantumblaze.lk",
    },
    genre: project.subtitle,
    keywords: project.techStack.join(", "),
  };

  return (
    <div className="story min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft size={15} aria-hidden /> Back to Projects
          </Link>

          <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
            {project.subtitle}
          </p>
          <h1
            className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#38bdf8]/30 bg-[#0e324a] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#134261]"
              >
                Visit Live Site <ExternalLink size={15} aria-hidden />
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5"
            >
              Discuss a Similar Build
            </Link>
          </div>

          {project.techStack.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Light Theme Case Study Body */}
      <main style={{ background: "var(--s-bg)" }}>
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-28">
          {/* Main Cover Image */}
          <div
            className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border"
            style={{
              background: "var(--s-surface-2)",
              borderColor: "var(--s-border)",
            }}
          >
            <Image
              src={project.imageUrl}
              alt={`${project.title} showcase`}
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Delivered Capabilities / Highlights */}
          {project.metrics && project.metrics.length > 0 && (
            <section className="mt-20">
              <p
                className="text-xs font-medium uppercase tracking-[0.18em]"
                style={{ color: "var(--s-accent)" }}
              >
                Key Capabilities
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="flex items-start gap-3 rounded-2xl border p-6"
                    style={{
                      background: "var(--s-surface)",
                      borderColor: "var(--s-border)",
                    }}
                  >
                    <CheckCircle2
                      size={18}
                      aria-hidden
                      className="mt-0.5 shrink-0"
                      style={{ color: "var(--s-accent)" }}
                    />
                    <span
                      className="text-sm font-medium sm:text-base"
                      style={{ color: "var(--s-text)" }}
                    >
                      {metric}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Screenshots Gallery */}
          {project.screenshots && project.screenshots.length > 0 && (
            <section className="mt-24">
              <p
                className="text-xs font-medium uppercase tracking-[0.18em]"
                style={{ color: "var(--s-accent)" }}
              >
                Inside the System
              </p>
              <h2
                className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl"
                style={{
                  fontFamily: "var(--font-grotesk)",
                  color: "var(--s-text)",
                }}
              >
                Product screens &amp; workflows
              </h2>
              <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
                {project.screenshots.map((shot) => (
                  <button
                    key={shot.url}
                    type="button"
                    onClick={() => setActiveShot(shot)}
                    className="group flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--s-accent)]"
                    style={{
                      background: "var(--s-surface)",
                      borderColor: "var(--s-border)",
                    }}
                  >
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden border-b"
                      style={{
                        background: "var(--s-surface-2)",
                        borderColor: "var(--s-border)",
                      }}
                    >
                      <Image
                        src={shot.url}
                        alt={shot.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-6 md:p-7">
                      <p
                        className="text-xs font-medium uppercase tracking-wider"
                        style={{ color: "var(--s-muted)" }}
                      >
                        {shot.subtitle}
                      </p>
                      <h3
                        className="mt-1.5 text-lg font-medium"
                        style={{ color: "var(--s-text)" }}
                      >
                        {shot.title}
                      </h3>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Active Deployments & Reports */}
          {((project.users && project.users.length > 0) ||
            (project.reports && project.reports.length > 0)) && (
            <div className="mt-24 grid gap-12 lg:grid-cols-2">
              {project.users && project.users.length > 0 && (
                <section>
                  <p
                    className="text-xs font-medium uppercase tracking-[0.18em]"
                    style={{ color: "var(--s-accent)" }}
                  >
                    Live Deployment
                  </p>
                  <h2
                    className="mt-3 text-2xl font-semibold tracking-tight"
                    style={{
                      fontFamily: "var(--font-grotesk)",
                      color: "var(--s-text)",
                    }}
                  >
                    In daily use
                  </h2>
                  <div className="mt-6 space-y-4">
                    {project.users.map((u) => (
                      <div
                        key={u.name}
                        className="flex items-center gap-4 rounded-2xl border p-6"
                        style={{
                          background: "var(--s-surface)",
                          borderColor: "var(--s-border)",
                        }}
                      >
                        {u.logo && (
                          <div
                            className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border bg-white p-1"
                            style={{ borderColor: "var(--s-border)" }}
                          >
                            <Image
                              src={u.logo}
                              alt={`${u.name} logo`}
                              fill
                              className="object-contain p-1"
                            />
                          </div>
                        )}
                        <div>
                          <p
                            className="font-medium"
                            style={{ color: "var(--s-text)" }}
                          >
                            {u.name}
                          </p>
                          <p
                            className="mt-0.5 flex items-center gap-1.5 text-xs"
                            style={{ color: "var(--s-muted)" }}
                          >
                            <MapPin size={12} aria-hidden /> {u.location}
                          </p>
                          <p
                            className="mt-1.5 text-sm"
                            style={{ color: "var(--s-text-2)" }}
                          >
                            {u.usage}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {project.reports && project.reports.length > 0 && (
                <section>
                  <p
                    className="text-xs font-medium uppercase tracking-[0.18em]"
                    style={{ color: "var(--s-accent)" }}
                  >
                    System Outputs
                  </p>
                  <h2
                    className="mt-3 text-2xl font-semibold tracking-tight"
                    style={{
                      fontFamily: "var(--font-grotesk)",
                      color: "var(--s-text)",
                    }}
                  >
                    Sample generated reports
                  </h2>
                  <div className="mt-6 space-y-3">
                    {project.reports.map((report) => (
                      <a
                        key={report.url}
                        href={report.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-2xl border p-5 transition-colors hover:border-[var(--s-accent)]"
                        style={{
                          background: "var(--s-surface)",
                          borderColor: "var(--s-border)",
                        }}
                      >
                        <div className="flex items-center gap-3.5">
                          <FileText
                            size={18}
                            aria-hidden
                            style={{ color: "var(--s-accent)" }}
                          />
                          <div>
                            <p
                              className="text-sm font-medium"
                              style={{ color: "var(--s-text)" }}
                            >
                              {report.name}
                            </p>
                            <p
                              className="text-xs"
                              style={{ color: "var(--s-muted)" }}
                            >
                              PDF Document
                            </p>
                          </div>
                        </div>
                        <ExternalLink
                          size={16}
                          aria-hidden
                          style={{ color: "var(--s-muted)" }}
                        />
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Dark Client Testimonial Band (if available) */}
        {project.testimonials && project.testimonials.length > 0 && (
          <section
            className="story-dark py-24 md:py-28"
            style={{ background: "var(--s-bg)" }}
            aria-label="Client feedback"
          >
            <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
              <p
                className="mb-8 text-xs font-medium uppercase tracking-[0.18em]"
                style={{ color: "var(--s-accent)" }}
              >
                Client Feedback
              </p>
              {project.testimonials.map((t) => (
                <figure key={t.clientName}>
                  <blockquote
                    className="text-2xl font-medium leading-relaxed tracking-tight sm:text-3xl sm:leading-snug"
                    style={{
                      fontFamily: "var(--font-grotesk)",
                      color: "var(--s-text)",
                    }}
                  >
                    “{t.message}”
                  </blockquote>
                  <figcaption className="mt-10 flex items-center justify-center gap-4">
                    {t.clientImage && (
                      <Image
                        src={t.clientImage}
                        alt=""
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-full border bg-white object-contain p-1"
                        style={{ borderColor: "var(--s-border)" }}
                      />
                    )}
                    <div className="text-left">
                      <p className="font-medium" style={{ color: "var(--s-text)" }}>
                        {t.clientName}
                      </p>
                      <p className="text-sm" style={{ color: "var(--s-muted)" }}>
                        {t.companyName}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Related Projects & Consultation CTA */}
        <section
          className="py-24 md:py-28"
          style={{ background: "var(--s-surface)" }}
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            {related.length > 0 && (
              <>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2
                    className="text-2xl font-semibold tracking-tight sm:text-3xl"
                    style={{
                      fontFamily: "var(--font-grotesk)",
                      color: "var(--s-text)",
                    }}
                  >
                    More projects
                  </h2>
                  <Link
                    href="/projects"
                    className="text-sm font-medium hover:underline"
                    style={{ color: "var(--s-accent)" }}
                  >
                    All projects →
                  </Link>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/projects/${item.slug}`}
                      className="group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--s-accent)]"
                      style={{
                        background: "var(--s-bg)",
                        borderColor: "var(--s-border)",
                      }}
                    >
                      <div
                        className="relative aspect-[16/10] w-full overflow-hidden"
                        style={{ background: "var(--s-surface-2)" }}
                      >
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          fill
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-6">
                        <p
                          className="text-xs uppercase tracking-wider"
                          style={{ color: "var(--s-muted)" }}
                        >
                          {item.subtitle}
                        </p>
                        <h3
                          className="mt-1.5 flex items-center justify-between gap-2 text-lg font-medium"
                          style={{ color: "var(--s-text)" }}
                        >
                          {item.title}
                          <ArrowUpRight
                            size={16}
                            aria-hidden
                            style={{ color: "var(--s-accent)" }}
                          />
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}

            <div
              className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 md:flex-row md:items-center md:p-12"
              style={{
                background: "var(--s-bg)",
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
                  Want to build something like this?
                </h2>
                <p
                  className="mt-2 text-sm sm:text-base"
                  style={{ color: "var(--s-text-2)" }}
                >
                  Book a free discovery call to discuss your workflow and goals.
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
        </section>
      </main>

      {/* Accessible Lightbox Modal */}
      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setActiveShot(null)}
        >
          <div
            className="relative grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-800 bg-[#050B14] text-white shadow-2xl lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-slate-900 lg:col-span-8">
              <Image
                src={activeShot.url}
                alt={activeShot.title}
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col justify-center p-8 lg:col-span-4">
              <p className="text-xs font-medium uppercase tracking-wider text-sky-400">
                {activeShot.subtitle}
              </p>
              <h3
                className="mt-2 text-2xl font-semibold"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                {activeShot.title}
              </h3>
              <ul className="mt-6 space-y-3 border-t border-slate-800 pt-6">
                {activeShot.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2
                      size={16}
                      aria-hidden
                      className="mt-0.5 shrink-0 text-sky-400"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => setActiveShot(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-black"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <StoryFooter />
    </div>
  );
}
