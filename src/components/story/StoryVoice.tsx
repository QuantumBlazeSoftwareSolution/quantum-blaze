import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";

export function StoryVoice() {
  const project = projects.find((p) => p.slug === "pharmacy-pos" && p.active);
  const quote = project?.testimonials?.[0];
  if (!project || !quote) return null;

  return (
    <section
      className="story-dark py-28 md:py-36"
      style={{ background: "var(--s-bg)" }}
      aria-label="Client testimonial"
    >
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <p
          className="mb-8 text-xs font-medium uppercase tracking-[0.18em]"
          style={{ color: "var(--s-accent)" }}
        >
          Client perspective
        </p>
        <figure>
          <blockquote
            className="text-2xl font-medium leading-relaxed tracking-tight sm:text-3xl sm:leading-snug"
            style={{
              fontFamily: "var(--font-grotesk)",
              color: "var(--s-text)",
            }}
          >
            “{quote.message}”
          </blockquote>
          <figcaption className="mt-10 flex items-center justify-center gap-4">
            {quote.clientImage && (
              <Image
                src={quote.clientImage}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 rounded-full border object-contain p-1 bg-white"
                style={{ borderColor: "var(--s-border)" }}
              />
            )}
            <div className="text-left">
              <p className="font-medium" style={{ color: "var(--s-text)" }}>
                {quote.clientName}
              </p>
              <p className="text-sm" style={{ color: "var(--s-muted)" }}>
                {quote.companyName} ·{" "}
                <Link
                  href={`/projects/${project.slug}`}
                  className="underline underline-offset-4 transition-colors hover:text-[var(--s-accent)]"
                >
                  Read the case study
                </Link>
              </p>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
