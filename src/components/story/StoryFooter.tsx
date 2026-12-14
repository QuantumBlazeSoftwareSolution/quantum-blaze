import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaLinkedin } from "react-icons/fa6";

const columns = [
  {
    title: "Company",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "Team", href: "/team" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "POS & Billing", href: "/pos-system" },
      { label: "Web Applications", href: "/web-apps" },
      { label: "Mobile Apps", href: "/mobile-apps" },
      { label: "Websites", href: "/websites" },
      { label: "SaaS Products", href: "/saas-development" },
    ],
  },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/quantum-blaze-software-solution-pvt-ltd",
    icon: FaLinkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/Quantum.Blaze.Pvt.Ltd",
    icon: FaFacebook,
  },
];

export function StoryFooter() {
  return (
    <footer
      className="story-dark border-t"
      style={{ borderColor: "var(--s-border)", background: "var(--s-bg)" }}
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1.5fr_1fr_1fr] md:px-10">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3"
            aria-label="Quantum Blaze home"
          >
            <Image
              src="/original-logo.png"
              alt=""
              width={34}
              height={34}
              className="h-8 w-8 object-contain"
            />
            <span className="font-semibold" style={{ color: "var(--s-text)" }}>
              Quantum Blaze
            </span>
          </Link>
          <p
            className="mt-4 max-w-xs text-sm leading-relaxed"
            style={{ color: "var(--s-muted)" }}
          >
            Precision software engineered for ambitious businesses.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[var(--s-accent)] hover:text-[var(--s-accent)]"
                style={{
                  borderColor: "var(--s-border)",
                  color: "var(--s-text-2)",
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h2
              className="text-sm font-medium"
              style={{ color: "var(--s-text)" }}
            >
              {col.title}
            </h2>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm transition-colors hover:text-[var(--s-accent)]"
                    style={{ color: "var(--s-muted)" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 border-t px-6 py-7 text-xs sm:flex-row sm:items-center md:px-10"
        style={{ borderColor: "var(--s-border)", color: "var(--s-muted)" }}
      >
        <p>© 2024–{new Date().getFullYear()} Quantum Blaze. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-[var(--s-accent)]">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-[var(--s-accent)]">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
