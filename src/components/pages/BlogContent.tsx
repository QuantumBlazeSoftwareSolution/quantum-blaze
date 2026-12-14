"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import { StoryNav } from "@/components/story/StoryNav";
import { StoryFooter } from "@/components/story/StoryFooter";
import { type BlogPost } from "@/lib/blogs";

interface BlogContentProps {
  initialBlogs: BlogPost[];
}

const categories = [
  "All",
  "Engineering",
  "Design",
  "Architecture",
  "Product Strategy",
] as const;

export function BlogContent({ initialBlogs }: BlogContentProps) {
  const [language, setLanguage] = useState<"en" | "si">("en");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    const saved = localStorage.getItem("blog_lang");
    if (saved === "en" || saved === "si") {
      setLanguage(saved);
    }
  }, []);

  const handleLanguageChange = (lang: "en" | "si") => {
    setLanguage(lang);
    try {
      localStorage.setItem("blog_lang", lang);
    } catch {
      // ignore storage errors
    }
  };

  const featuredPost = initialBlogs.find((b) => b.featured) || initialBlogs[0];
  const filteredPosts = initialBlogs.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title[language].toLowerCase().includes(q) ||
      post.description[language].toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const gridPosts =
    searchQuery === "" && selectedCategory === "All" && featuredPost
      ? filteredPosts.filter((p) => p.id !== featuredPost.id)
      : filteredPosts;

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
            The Journal
          </p>
          <h1
            className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            Engineering notes &amp; product thinking.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Practical lessons from building POS systems, web platforms, and
            custom software for real businesses.
          </p>
        </div>
      </section>

      {/* Light Theme Articles */}
      <main className="py-20 md:py-28" style={{ background: "var(--s-bg)" }}>
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Controls Bar */}
          <div
            className="flex flex-col gap-5 border-b pb-8 lg:flex-row lg:items-center lg:justify-between"
            style={{ borderColor: "var(--s-border)" }}
          >
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className="rounded-lg border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors"
                    style={{
                      background: active ? "#0e324a" : "var(--s-surface)",
                      borderColor: active ? "#0e324a" : "var(--s-border)",
                      color: active ? "#ffffff" : "var(--s-text-2)",
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[240px] flex-1 sm:flex-initial">
                <Search
                  size={15}
                  aria-hidden
                  className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--s-muted)" }}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  aria-label="Search articles"
                  className="w-full rounded-lg border py-2 pl-10 pr-4 text-sm outline-none transition-colors focus:border-[var(--s-accent)]"
                  style={{
                    background: "var(--s-surface)",
                    borderColor: "var(--s-border)",
                    color: "var(--s-text)",
                  }}
                />
              </div>

              <div
                className="inline-flex rounded-lg border p-1"
                style={{
                  background: "var(--s-surface)",
                  borderColor: "var(--s-border)",
                }}
              >
                {(["en", "si"] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleLanguageChange(lang)}
                    className="rounded-md px-3 py-1 text-xs font-medium uppercase transition-colors"
                    style={{
                      background:
                        language === lang ? "#0e324a" : "transparent",
                      color: language === lang ? "#ffffff" : "var(--s-muted)",
                    }}
                  >
                    {lang === "en" ? "EN" : "සිං"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Featured Post */}
          {searchQuery === "" && selectedCategory === "All" && featuredPost && (
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group mt-12 grid overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--s-accent)] lg:grid-cols-12"
              style={{
                background: "var(--s-surface)",
                borderColor: "var(--s-border)",
              }}
            >
              <div
                className="relative aspect-[16/10] w-full overflow-hidden lg:col-span-5 lg:aspect-auto lg:min-h-[340px]"
                style={{ background: "var(--s-surface-2)" }}
              >
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title[language]}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-between p-8 md:p-10 lg:col-span-7">
                <div>
                  <div
                    className="flex items-center gap-3 text-xs"
                    style={{ color: "var(--s-muted)" }}
                  >
                    <span
                      className="font-medium uppercase tracking-wider"
                      style={{ color: "var(--s-accent)" }}
                    >
                      {featuredPost.category}
                    </span>
                    <span aria-hidden>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} aria-hidden /> {featuredPost.date}
                    </span>
                    <span aria-hidden>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} aria-hidden /> {featuredPost.readTime}
                    </span>
                  </div>
                  <h2
                    className="mt-4 text-2xl font-semibold tracking-tight transition-colors group-hover:text-[var(--s-accent)] sm:text-3xl"
                    style={{
                      fontFamily: "var(--font-grotesk)",
                      color: "var(--s-text)",
                    }}
                  >
                    {featuredPost.title[language]}
                  </h2>
                  <p
                    className="mt-3 text-sm leading-relaxed sm:text-base"
                    style={{ color: "var(--s-text-2)" }}
                  >
                    {featuredPost.description[language]}
                  </p>
                </div>

                <div
                  className="mt-8 flex items-center justify-between border-t pt-6"
                  style={{ borderColor: "var(--s-border)" }}
                >
                  <div>
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--s-text)" }}
                    >
                      {featuredPost.author.name}
                    </p>
                    <p className="text-xs" style={{ color: "var(--s-muted)" }}>
                      {featuredPost.author.role}
                    </p>
                  </div>
                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-medium"
                    style={{ color: "var(--s-accent)" }}
                  >
                    Read article <ArrowRight size={15} aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Articles Grid */}
          {gridPosts.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
              {gridPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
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
                    <img
                      src={post.coverImage}
                      alt={post.title[language]}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div
                        className="flex items-center gap-2.5 text-xs"
                        style={{ color: "var(--s-muted)" }}
                      >
                        <span
                          className="font-medium uppercase tracking-wider"
                          style={{ color: "var(--s-accent)" }}
                        >
                          {post.category}
                        </span>
                        <span aria-hidden>·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h2
                        className="mt-3 text-xl font-medium leading-snug transition-colors group-hover:text-[var(--s-accent)]"
                        style={{ color: "var(--s-text)" }}
                      >
                        {post.title[language]}
                      </h2>
                      <p
                        className="mt-2.5 line-clamp-3 text-sm leading-relaxed"
                        style={{ color: "var(--s-text-2)" }}
                      >
                        {post.description[language]}
                      </p>
                    </div>
                    <p
                      className="mt-6 border-t pt-4 text-xs"
                      style={{
                        borderColor: "var(--s-border)",
                        color: "var(--s-muted)",
                      }}
                    >
                      {post.author.name} · {post.date}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div
              className="mt-16 rounded-2xl border p-12 text-center"
              style={{
                background: "var(--s-surface)",
                borderColor: "var(--s-border)",
              }}
            >
              <p className="text-base" style={{ color: "var(--s-text-2)" }}>
                No articles match your current filter.
              </p>
            </div>
          )}
        </div>
      </main>

      <StoryFooter />
    </div>
  );
}
