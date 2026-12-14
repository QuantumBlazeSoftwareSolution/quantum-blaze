import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/projects";

const featured: { slug: string; line: string }[] = [
  {
    slug: "pharmacy-pos",
    line: "Offline-ready billing, batch control, and expiry alerts built for daily pharmacy operations.",
  },
  {
    slug: "lms",
    line: "Live lessons, recorded content, and assessments unified for Quality Econ.",
  },
  {
    slug: "cinevista",
    line: "Real-time seat selection, showtimes, and online ticketing for movie theaters.",
  },
  {
    slug: "artflix",
    line: "Bespoke framing and fine-art commerce with interactive frame previews.",
  },
  {
    slug: "stc-computer-shop",
    line: "Custom PC builder with live compatibility checks and inventory control.",
  },
];

export function StoryWork() {
  const items = featured
    .map((f) => ({
      ...f,
      project: projects.find((p) => p.slug === f.slug && p.active),
    }))
    .filter(
      (f): f is { slug: string; line: string; project: Project } => !!f.project
    );

  if (items.length === 0) return null;
  const [lead, ...rest] = items;

  return (
    <section
      id="work"
      className="scroll-mt-20 py-28 md:py-36"
      style={{ background: "var(--s-surface)" }}
      aria-labelledby="work-title"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p
              className="text-xs font-medium uppercase tracking-[0.18em]"
              style={{ color: "var(--s-accent)" }}
            >
              Proof in production
            </p>
            <h2
              id="work-title"
              className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]"
              style={{ fontFamily: "var(--font-grotesk)", color: "var(--s-text)" }}
            >
              Systems shipped and trusted in the real world.
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium transition-colors hover:border-[var(--s-accent)]"
            style={{
              borderColor: "var(--s-border)",
              color: "var(--s-text)",
              background: "var(--s-bg)",
            }}
          >
            View all projects <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>

        <div className="mt-16 grid gap-6 md:gap-8 lg:grid-cols-4 lg:grid-rows-2">
          <WorkCard item={lead} large />
          {rest.map((item) => (
            <WorkCard key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkCard({
  item,
  large = false,
}: {
  item: { line: string; project: Project };
  large?: boolean;
}) {
  const { project, line } = item;
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--s-accent)] ${
        large ? "lg:col-span-2 lg:row-span-2" : ""
      }`}
      style={{
        background: "var(--s-bg)",
        borderColor: "var(--s-border)",
      }}
    >
      <div
        className={`relative w-full overflow-hidden ${
          large ? "aspect-[16/10] lg:flex-1" : "aspect-[16/10]"
        }`}
        style={{ background: "var(--s-surface-2)" }}
      >
        <Image
          src={project.imageUrl}
          alt={`${project.title} — ${project.subtitle}`}
          fill
          sizes={
            large
              ? "(min-width: 1024px) 50vw, 100vw"
              : "(min-width: 1024px) 25vw, 100vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className={large ? "p-8 md:p-10" : "p-6 md:p-7"}>
        <p
          className="text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--s-muted)" }}
        >
          {project.subtitle}
        </p>
        <h3
          className={`mt-2 flex items-center justify-between gap-3 font-medium ${
            large ? "text-2xl" : "text-lg"
          }`}
          style={{ color: "var(--s-text)" }}
        >
          {project.title}
          <ArrowUpRight
            size={18}
            aria-hidden
            className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            style={{ color: "var(--s-accent)" }}
          />
        </h3>
        <p
          className="mt-2.5 text-sm leading-relaxed"
          style={{ color: "var(--s-text-2)" }}
        >
          {line}
        </p>
      </div>
    </Link>
  );
}
