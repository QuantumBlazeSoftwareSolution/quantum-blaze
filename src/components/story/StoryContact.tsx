"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";

const projectTypes = [
  "POS / Billing System",
  "Web Application",
  "Mobile App",
  "Website / Online Store",
  "SaaS Product",
  "Not sure yet",
];

const budgets = [
  "< 100,000 LKR",
  "100,000 – 500,000 LKR",
  "500,000 – 1,000,000 LKR",
  "1,000,000 – 5,000,000 LKR",
  "5,000,000+ LKR",
  "Not sure yet",
];

const FRIENDLY_ERROR =
  "We couldn't send your message right now. Please check your connection and try again, or email contact@quantumblaze.lk.";

type Form = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
};
const empty: Form = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  message: "",
};

export function StoryContact() {
  const [form, setForm] = useState<Form>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const update = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (status === "error") setStatus("idle");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const { sendContactEmail } = await import(
        "@/lib/actions/email/contact"
      );
      const result = await sendContactEmail({
        ...form,
        phone: form.phone.trim() || undefined,
        projectType: form.projectType || "Not specified",
        budget: form.budget || "Not specified",
      });
      if (result.success) {
        setStatus("sent");
        setForm(empty);
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Contact form submit failed", err);
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--s-accent)]";
  const fieldStyle = {
    background: "var(--s-bg)",
    borderColor: "var(--s-border)",
    color: "var(--s-text)",
  };
  const label = "mb-2 block text-sm font-medium";

  return (
    <section
      id="contact"
      className="scroll-mt-20 py-28 md:py-36"
      style={{ background: "var(--s-bg)" }}
      aria-labelledby="contact-title"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <p
            className="text-xs font-medium uppercase tracking-[0.18em]"
            style={{ color: "var(--s-accent)" }}
          >
            Start the conversation
          </p>
          <h2
            id="contact-title"
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]"
            style={{ fontFamily: "var(--font-grotesk)", color: "var(--s-text)" }}
          >
            Tell us what you&apos;re building.
          </h2>
          <p
            className="mt-6 max-w-md text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--s-text-2)" }}
          >
            Book a free 20-minute discovery call or send a short note. No sales
            pressure — just honest clarity on scope, timeline, and architecture.
          </p>

          <ul className="mt-10 space-y-2">
            {[
              {
                icon: Mail,
                label: "contact@quantumblaze.lk",
                href: "mailto:contact@quantumblaze.lk",
              },
              {
                icon: Phone,
                label: "+94 78 805 6838",
                href: "tel:+94788056838",
              },
              {
                icon: Phone,
                label: "+94 71 968 1816",
                href: "tel:+94719681816",
              },
              {
                icon: MapPin,
                label: "Urapola, Sri Lanka",
                href: "https://maps.google.com/?q=Urapola,+Sri+Lanka",
              },
            ].map(({ icon: Icon, label: text, href }) => (
              <li key={text}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="inline-flex min-h-11 items-center gap-3 text-sm transition-colors hover:text-[var(--s-accent)] sm:text-base"
                  style={{ color: "var(--s-text-2)" }}
                >
                  <Icon
                    size={18}
                    aria-hidden
                    style={{ color: "var(--s-accent)" }}
                  />
                  {text}
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm" style={{ color: "var(--s-muted)" }}>
            Have questions first?{" "}
            <Link
              href="/faq"
              className="underline underline-offset-4 transition-colors hover:text-[var(--s-accent)]"
            >
              Read the FAQ
            </Link>
          </p>
        </div>

        <div
          className="rounded-2xl border p-8 md:p-10"
          style={{
            background: "var(--s-surface)",
            borderColor: "var(--s-border)",
          }}
        >
          {status === "sent" ? (
            <div
              role="status"
              className="flex min-h-[420px] flex-col items-center justify-center text-center"
            >
              <CheckCircle2
                size={44}
                aria-hidden
                style={{ color: "var(--s-accent)" }}
              />
              <h3
                className="mt-6 text-2xl font-medium"
                style={{ color: "var(--s-text)" }}
              >
                Message received
              </h3>
              <p
                className="mt-3 max-w-sm text-sm leading-relaxed sm:text-base"
                style={{ color: "var(--s-text-2)" }}
              >
                Thanks for reaching out. We&apos;ve emailed you a confirmation
                and will get back to you soon.
              </p>
              <button
                type="button"
                className="mt-8 inline-flex items-center justify-center rounded-lg border px-5 py-3 text-sm font-medium transition-colors hover:border-[var(--s-accent)]"
                style={{
                  borderColor: "var(--s-border)",
                  color: "var(--s-text)",
                }}
                onClick={() => setStatus("idle")}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5" noValidate={false}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="c-name"
                    className={label}
                    style={{ color: "var(--s-text)" }}
                  >
                    Your name
                  </label>
                  <input
                    id="c-name"
                    name="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    className={field}
                    style={fieldStyle}
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-email"
                    className={label}
                    style={{ color: "var(--s-text)" }}
                  >
                    Email
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    className={field}
                    style={fieldStyle}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="c-phone"
                  className={label}
                  style={{ color: "var(--s-text)" }}
                >
                  Contact number{" "}
                  <span style={{ color: "var(--s-muted)" }}>(optional)</span>
                </label>
                <input
                  id="c-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+94 7X XXX XXXX"
                  value={form.phone}
                  onChange={update}
                  className={field}
                  style={fieldStyle}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="c-type"
                    className={label}
                    style={{ color: "var(--s-text)" }}
                  >
                    What do you need?{" "}
                    <span style={{ color: "var(--s-muted)" }}>(optional)</span>
                  </label>
                  <select
                    id="c-type"
                    name="projectType"
                    value={form.projectType}
                    onChange={update}
                    className={field}
                    style={fieldStyle}
                  >
                    <option value="">Choose one</option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="c-budget"
                    className={label}
                    style={{ color: "var(--s-text)" }}
                  >
                    Budget{" "}
                    <span style={{ color: "var(--s-muted)" }}>(optional)</span>
                  </label>
                  <select
                    id="c-budget"
                    name="budget"
                    value={form.budget}
                    onChange={update}
                    className={field}
                    style={fieldStyle}
                  >
                    <option value="">Choose a range</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="c-message"
                  className={label}
                  style={{ color: "var(--s-text)" }}
                >
                  About your project
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={update}
                  placeholder="A few lines about what you want to build."
                  className={`${field} resize-none`}
                  style={fieldStyle}
                />
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-xl border px-4 py-3 text-sm"
                  style={{
                    borderColor: "rgba(239,68,68,0.35)",
                    color: "#ef4444",
                    background: "rgba(239,68,68,0.06)",
                  }}
                >
                  {FRIENDLY_ERROR}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0e324a] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#134261] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? (
                  "Sending…"
                ) : (
                  <>
                    Send message <ArrowRight size={16} aria-hidden />
                  </>
                )}
              </button>
              <p
                className="text-center text-xs"
                style={{ color: "var(--s-muted)" }}
              >
                We only use your details to reply. See our{" "}
                <Link href="/privacy" className="underline underline-offset-4">
                  privacy policy
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
