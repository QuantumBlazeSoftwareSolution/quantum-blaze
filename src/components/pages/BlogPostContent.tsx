"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { StoryNav } from "@/components/story/StoryNav";
import { StoryFooter } from "@/components/story/StoryFooter";
import { type BlogPost } from "@/lib/blogs";

interface BlogPostContentProps {
  blog: BlogPost;
  relatedPosts: BlogPost[];
}

export function BlogPostContent({ blog, relatedPosts }: BlogPostContentProps) {
  const [language, setLanguage] = useState<"en" | "si">("en");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("blog_lang");
    if (saved === "en" || saved === "si") {
      setLanguage(saved);
    }

    const handleScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(window.scrollY / total);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLanguageChange = (lang: "en" | "si") => {
    setLanguage(lang);
    try {
      localStorage.setItem("blog_lang", lang);
    } catch {
      // ignore storage errors
    }
  };

  const renderContent = (text?: string) => {
    if (!text || typeof text !== "string") return null;
    return text.split("\n\n").map((paragraph, index) => {
      const trimmed = paragraph.trim();
      if (!trimmed) return null;

      if (trimmed.startsWith("###")) {
        return (
          <h3
            key={index}
            className="mt-10 mb-4 text-xl font-semibold tracking-tight sm:text-2xl"
            style={{
              fontFamily: "var(--font-grotesk)",
              color: "var(--s-text)",
            }}
          >
            {trimmed.replace("###", "").trim()}
          </h3>
        );
      }

      if (trimmed.startsWith("##")) {
        return (
          <h2
            key={index}
            className="mt-12 mb-4 text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{
              fontFamily: "var(--font-grotesk)",
              color: "var(--s-text)",
            }}
          >
            {trimmed.replace("##", "").trim()}
          </h2>
        );
      }

      if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
        const items = trimmed.split(/\n[\*\-]\s/);
        return (
          <ul
            key={index}
            className="my-5 list-disc space-y-2.5 pl-6 text-base leading-relaxed"
            style={{ color: "var(--s-text-2)" }}
          >
            {items.map((item, i) => (
              <li key={i}>{item.replace(/^[\*\-]\s/, "").trim()}</li>
            ))}
          </ul>
        );
      }

      return (
        <p
          key={index}
          className="mb-6 text-base leading-relaxed sm:text-[1.0625rem]"
          style={{ color: "var(--s-text-2)" }}
        >
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="story min-h-screen">
      {/* Reading progress */}
      <div
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-sky-400 transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <StoryNav />

      {/* Dark Article Header */}
      <section className="story-dark relative overflow-hidden bg-[#050B14] px-6 pt-36 pb-16 text-white md:px-10 md:pt-44 md:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 45% at 50% 25%, rgba(56,189,248,0.12), transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
            >
              <ArrowLeft size={15} aria-hidden /> Back to articles
            </Link>

            <div className="inline-flex rounded-lg border border-white/15 bg-white/5 p-1">
              {(["en", "si"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
                  className={`rounded-md px-3 py-1 text-xs font-medium uppercase transition-colors ${
                    language === lang
                      ? "bg-[#0e324a] text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {lang === "en" ? "EN" : "සිං"}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
            {blog.category}
          </p>
          <h1
            className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            {blog.title[language]}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3">
              <img
                src={blog.author.image}
                alt={blog.author.name}
                className="h-10 w-10 rounded-full border border-white/15 object-cover"
              />
              <div>
                <p className="text-sm font-medium text-white">
                  {blog.author.name}
                </p>
                <p className="text-xs text-slate-400">{blog.author.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} aria-hidden /> {blog.date}
              </span>
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} aria-hidden /> {blog.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Light Theme Article Body */}
      <main className="py-16 md:py-24" style={{ background: "var(--s-bg)" }}>
        <article className="mx-auto max-w-3xl px-6 md:px-10">
          <div
            className="mb-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border"
            style={{
              background: "var(--s-surface-2)",
              borderColor: "var(--s-border)",
            }}
          >
            <img
              src={blog.coverImage}
              alt={blog.title[language]}
              className="h-full w-full object-cover"
            />
          </div>

          <div>{renderContent(blog.content[language])}</div>

          {/* Consultation CTA */}
          <div
            className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 md:flex-row md:items-center"
            style={{
              background: "var(--s-surface)",
              borderColor: "var(--s-border)",
            }}
          >
            <div>
              <h2
                className="text-xl font-semibold tracking-tight"
                style={{
                  fontFamily: "var(--font-grotesk)",
                  color: "var(--s-text)",
                }}
              >
                Building a system like this?
              </h2>
              <p
                className="mt-1.5 text-sm"
                style={{ color: "var(--s-text-2)" }}
              >
                Book a free discovery call with our engineering team.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0e324a] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#134261]"
            >
              Book a Call <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </article>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section
            className="mx-auto mt-20 max-w-5xl border-t px-6 pt-16 md:px-10"
            style={{ borderColor: "var(--s-border)" }}
          >
            <h2
              className="text-2xl font-semibold tracking-tight"
              style={{
                fontFamily: "var(--font-grotesk)",
                color: "var(--s-text)",
              }}
            >
              More articles
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {relatedPosts.slice(0, 2).map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--s-accent)]"
                  style={{
                    background: "var(--s-surface)",
                    borderColor: "var(--s-border)",
                  }}
                >
                  <div className="p-7">
                    <p
                      className="text-xs font-medium uppercase tracking-wider"
                      style={{ color: "var(--s-accent)" }}
                    >
                      {post.category}
                    </p>
                    <h3
                      className="mt-2 text-lg font-medium transition-colors group-hover:text-[var(--s-accent)]"
                      style={{ color: "var(--s-text)" }}
                    >
                      {post.title[language]}
                    </h3>
                    <p
                      className="mt-2 line-clamp-2 text-sm"
                      style={{ color: "var(--s-text-2)" }}
                    >
                      {post.description[language]}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <StoryFooter />
    </div>
  );
}
