"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { StoryNav } from "@/components/story/StoryNav";
import { StoryFooter } from "@/components/story/StoryFooter";

const faqs = [
  {
    category: "General",
    items: [
      {
        question: "What services does Quantum Blaze offer?",
        answer:
          "We specialize in custom software development, web application engineering, desktop application development (using Tauri & Electron), mobile app development, and UI/UX design. We deliver end-to-end solutions tailored to your business needs.",
      },
      {
        question: "How do I get started with a project?",
        answer:
          "Simply reach out to us through our contact form or email. We'll schedule a discovery call to understand your requirements, followed by a detailed proposal with timeline and cost estimates. Once approved, we begin development immediately.",
      },
      {
        question: "Do you offer ongoing support and maintenance?",
        answer:
          "Yes. All our projects come with a complimentary support period after delivery. We also offer long-term maintenance packages that include bug fixes, performance monitoring, feature updates, and priority support.",
      },
    ],
  },
  {
    category: "Technical",
    items: [
      {
        question: "What technologies do you primarily work with?",
        answer:
          "Our core stack includes Next.js, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Prisma for web applications. For desktop apps, we use Tauri and Electron. For mobile, we work with Flutter and React Native. We choose the best technology based on your project requirements.",
      },
      {
        question: "Can you build cross-platform desktop applications?",
        answer:
          "Absolutely. We build lightweight, fast cross-platform desktop applications using Tauri (Rust-based) that run on Windows, macOS, and Linux. Unlike Electron apps, Tauri apps are significantly smaller in size and consume less memory.",
      },
      {
        question: "Do your applications work offline?",
        answer:
          "Yes, we can engineer offline-capable applications. Our POS systems and desktop applications are designed to function seamlessly without an internet connection, with automatic data synchronization when connectivity is restored.",
      },
    ],
  },
  {
    category: "Pricing & Timeline",
    items: [
      {
        question: "How much does a typical project cost?",
        answer:
          "Project costs vary based on complexity, features, and timeline. We provide transparent, detailed quotes after understanding your requirements. We offer both fixed-price and milestone-based payment structures to suit your budget.",
      },
      {
        question: "What is the typical project timeline?",
        answer:
          "A standard web application takes 4-8 weeks, while complex enterprise systems may take 3-6 months. Desktop applications typically require 6-12 weeks. We provide a detailed timeline during the proposal phase and keep you updated throughout development.",
      },
      {
        question: "Do you offer revisions during development?",
        answer:
          "Yes. We follow an agile development process with regular check-ins and demos. You can provide feedback at every milestone, and we incorporate reasonable revisions to ensure the final product matches your vision perfectly.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openKey, setOpenKey] = useState<string | null>("General-0");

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
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
            Support &amp; Knowledge Base
          </p>
          <h1
            className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            Frequently asked questions
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Clear answers about how we scope, build, price, and support your
            software.
          </p>
        </div>
      </section>

      {/* Light Theme FAQ Accordion */}
      <main className="py-24 md:py-32" style={{ background: "var(--s-bg)" }}>
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <div className="space-y-14">
            {faqs.map((group) => (
              <section key={group.category}>
                <h2
                  className="text-xs font-medium uppercase tracking-[0.18em]"
                  style={{ color: "var(--s-accent)" }}
                >
                  {group.category}
                </h2>
                <div
                  className="mt-5 divide-y rounded-2xl border"
                  style={{
                    background: "var(--s-surface)",
                    borderColor: "var(--s-border)",
                  }}
                >
                  {group.items.map((item, idx) => {
                    const key = `${group.category}-${idx}`;
                    const isOpen = openKey === key;
                    return (
                      <div
                        key={key}
                        style={{ borderColor: "var(--s-border)" }}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenKey(isOpen ? null : key)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-medium transition-colors sm:px-8"
                          style={{
                            color: isOpen ? "var(--s-accent)" : "var(--s-text)",
                          }}
                        >
                          <span>{item.question}</span>
                          <ChevronDown
                            size={18}
                            aria-hidden
                            className={`shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            style={{ color: "var(--s-muted)" }}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-6 sm:px-8">
                            <p
                              className="text-sm leading-relaxed sm:text-base"
                              style={{ color: "var(--s-text-2)" }}
                            >
                              {item.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <div
            className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 md:flex-row md:items-center md:p-10"
            style={{
              background: "var(--s-surface)",
              borderColor: "var(--s-border)",
            }}
          >
            <div>
              <h2
                className="text-xl font-semibold tracking-tight sm:text-2xl"
                style={{
                  fontFamily: "var(--font-grotesk)",
                  color: "var(--s-text)",
                }}
              >
                Still have a question?
              </h2>
              <p
                className="mt-1.5 text-sm sm:text-base"
                style={{ color: "var(--s-text-2)" }}
              >
                Send us a message and we&apos;ll give you a straightforward
                answer.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0e324a] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#134261]"
            >
              Contact Us <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </main>

      <StoryFooter />
    </div>
  );
}
