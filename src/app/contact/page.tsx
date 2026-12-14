import { StoryNav } from "@/components/story/StoryNav";
import { StoryContact } from "@/components/story/StoryContact";
import { StoryFooter } from "@/components/story/StoryFooter";

export const metadata = {
  title: "Contact Us | Quantum Blaze",
  description:
    "Get in touch with Quantum Blaze. Let's discuss your next custom web application, POS system, mobile app, or SaaS product.",
};

export default function ContactPage() {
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
            Contact
          </p>
          <h1
            className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            Let&apos;s build something dependable.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Share what you&apos;re working on. We&apos;ll reply with honest
            questions, architecture thoughts, and a clear next step.
          </p>
        </div>
      </section>

      <main>
        <StoryContact />
      </main>

      <StoryFooter />
    </div>
  );
}
