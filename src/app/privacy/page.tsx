import { Metadata } from "next";
import { StoryNav } from "@/components/story/StoryNav";
import { StoryFooter } from "@/components/story/StoryFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicy() {
  return (
    <div className="story min-h-screen">
      <StoryNav />

      <section className="story-dark relative overflow-hidden bg-[#050B14] px-6 pt-36 pb-16 text-white md:px-10 md:pt-44 md:pb-20">
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
            Legal
          </p>
          <h1
            className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-slate-400">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
      </section>

      <main className="py-20 md:py-28" style={{ background: "var(--s-bg)" }}>
        <div className="mx-auto max-w-3xl space-y-10 px-6 md:px-10">
          <section>
            <h2
              className="mb-4 text-2xl font-semibold"
              style={{
                fontFamily: "var(--font-grotesk)",
                color: "var(--s-text)",
              }}
            >
              1. Introduction
            </h2>
            <p
              className="mb-4 leading-relaxed"
              style={{ color: "var(--s-text-2)" }}
            >
              At Quantum Blaze, we take your privacy seriously. This Privacy
              Policy explains how we collect, use, disclose, and safeguard your
              information when you visit our website or engage with our
              services.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--s-text-2)" }}>
              Please read this privacy policy carefully. If you do not agree
              with the terms of this privacy policy, please do not access the
              site.
            </p>
          </section>

          <section>
            <h2
              className="mb-4 text-2xl font-semibold"
              style={{
                fontFamily: "var(--font-grotesk)",
                color: "var(--s-text)",
              }}
            >
              2. Information We Collect
            </h2>
            <p
              className="mb-4 leading-relaxed"
              style={{ color: "var(--s-text-2)" }}
            >
              We may collect information about you in a variety of ways. The
              information we may collect on the Site includes:
            </p>
            <ul
              className="list-disc space-y-2.5 pl-6 leading-relaxed"
              style={{ color: "var(--s-text-2)" }}
            >
              <li>
                <strong style={{ color: "var(--s-text)" }}>Personal Data:</strong>{" "}
                Personally identifiable information, such as your name, email
                address, and telephone number that you voluntarily give to us
                when you choose to participate in various activities related to
                the Site, such as contacting us.
              </li>
              <li>
                <strong style={{ color: "var(--s-text)" }}>
                  Derivative Data:
                </strong>{" "}
                Information our servers automatically collect when you access
                the Site, such as your IP address, your browser type, your
                operating system, your access times, and the pages you have
                viewed directly before and after accessing the Site.
              </li>
            </ul>
          </section>

          <section>
            <h2
              className="mb-4 text-2xl font-semibold"
              style={{
                fontFamily: "var(--font-grotesk)",
                color: "var(--s-text)",
              }}
            >
              3. Use of Your Information
            </h2>
            <p
              className="mb-4 leading-relaxed"
              style={{ color: "var(--s-text-2)" }}
            >
              Having accurate information about you permits us to provide you
              with a smooth, efficient, and customized experience. Specifically,
              we may use information collected about you via the Site to:
            </p>
            <ul
              className="list-disc space-y-2.5 pl-6 leading-relaxed"
              style={{ color: "var(--s-text-2)" }}
            >
              <li>Respond to your project inquiries and provide consultation.</li>
              <li>Improve our website and services.</li>
              <li>
                Send you periodic emails regarding your project or other
                products and services.
              </li>
            </ul>
          </section>

          <section>
            <h2
              className="mb-4 text-2xl font-semibold"
              style={{
                fontFamily: "var(--font-grotesk)",
                color: "var(--s-text)",
              }}
            >
              4. Contact Us
            </h2>
            <p className="leading-relaxed" style={{ color: "var(--s-text-2)" }}>
              If you have questions or comments about this Privacy Policy,
              please contact us at:
            </p>
            <p
              className="mt-4 leading-relaxed"
              style={{ color: "var(--s-text)" }}
            >
              <strong>Quantum Blaze</strong>
              <br />
              Urapola, Sri Lanka
              <br />
              Email: contact@quantumblaze.lk
            </p>
          </section>
        </div>
      </main>

      <StoryFooter />
    </div>
  );
}
