import { Metadata } from "next";
import { StoryNav } from "@/components/story/StoryNav";
import { StoryFooter } from "@/components/story/StoryFooter";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsOfService() {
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
            Terms of Service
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
              1. Agreement to Terms
            </h2>
            <p
              className="mb-4 leading-relaxed"
              style={{ color: "var(--s-text-2)" }}
            >
              These Terms of Service constitute a legally binding agreement made
              between you and Quantum Blaze concerning your access to and use
              of our website and services.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--s-text-2)" }}>
              By accessing the site, you agree that you have read, understood,
              and agree to be bound by all of these Terms of Service. If you do
              not agree with all of these Terms of Service, then you are
              expressly prohibited from using the site and you must discontinue
              use immediately.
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
              2. Intellectual Property Rights
            </h2>
            <p className="leading-relaxed" style={{ color: "var(--s-text-2)" }}>
              Unless otherwise indicated, the Site is our proprietary property
              and all source code, databases, functionality, software, website
              designs, audio, video, text, photographs, and graphics on the Site
              (collectively, the &quot;Content&quot;) and the trademarks, service
              marks, and logos contained therein are owned or controlled by us
              or licensed to us.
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
              3. User Representations
            </h2>
            <p
              className="mb-4 leading-relaxed"
              style={{ color: "var(--s-text-2)" }}
            >
              By using the Site, you represent and warrant that:
            </p>
            <ul
              className="list-disc space-y-2.5 pl-6 leading-relaxed"
              style={{ color: "var(--s-text-2)" }}
            >
              <li>
                All registration information you submit will be true, accurate,
                current, and complete.
              </li>
              <li>
                You will maintain the accuracy of such information and promptly
                update such registration information as necessary.
              </li>
              <li>
                You have the legal capacity and you agree to comply with these
                Terms of Service.
              </li>
              <li>
                You will not use the Site for any illegal or unauthorized
                purpose.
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
              4. Modifications and Interruptions
            </h2>
            <p className="leading-relaxed" style={{ color: "var(--s-text-2)" }}>
              We reserve the right to change, modify, or remove the contents of
              the Site at any time or for any reason at our sole discretion
              without notice. We also reserve the right to modify or discontinue
              all or part of the Site without notice at any time. We will not
              be liable to you or any third party for any modification, price
              change, suspension, or discontinuance of the Site.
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
              5. Contact Us
            </h2>
            <p className="leading-relaxed" style={{ color: "var(--s-text-2)" }}>
              In order to resolve a complaint regarding the Site or to receive
              further information regarding use of the Site, please contact us
              at:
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
