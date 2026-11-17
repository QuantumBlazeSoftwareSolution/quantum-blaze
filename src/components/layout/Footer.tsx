"use client";
import { motion } from "framer-motion";
import { FaLinkedin, FaFacebook } from "react-icons/fa6";
import Image from "next/image";

const footerLinks = {
  Company: [
    { label: "About Us", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Projects", href: "/projects" },
    { label: "Team", href: "/#team" },
    { label: "Blog", href: "/blog" },
  ],
  Services: [
    { label: "POS & Billing Systems", href: "/pos-system" },
    { label: "Mobile App Development", href: "/mobile-apps" },
    { label: "Web Applications", href: "/web-apps" },
    { label: "Website Development", href: "/websites" },
    { label: "Enterprise SaaS Solutions", href: "/saas-development" },
  ],
  Contact: [
    {
      label: "contact@quantumblaze.lk",
      href: "mailto:contact@quantumblaze.lk",
    },
    { label: "+94 78 805 6838", href: "tel:+94788056838" },
    { label: "+94 71 968 1816", href: "tel:+94719681816" },
    { label: "Urapola, Sri Lanka", href: "/contact" },
  ],
};

const socialLinks = [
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

export function Footer() {
  return (
    <footer
      className="relative border-t overflow-hidden"
      style={{
        borderColor: "rgba(56,189,248,0.08)",
        background: "var(--bg-primary)",
      }}
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(14,165,233,0.04)" }}
      />

      <div className="container-wide py-16">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-2">
              <Image
                src="/original-logo.png"
                alt="Quantum Blaze Logo"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
              />
              <span className="text-lg font-black tracking-tight font-inter text-white uppercase">
                Quantum <span className="text-sky-400">Blaze</span>
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "var(--text-muted)" }}
            >
              Think beyond limitation
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-xs text-sky-400 hover:border-sky-400/40 transition-all duration-200 hover:text-white"
                  title={s.label}
                >
                  <s.icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-sky-400 mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors duration-200 hover:text-sky-400"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t"
          style={{ borderColor: "rgba(56,189,248,0.08)" }}
        >
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © 2024 - {new Date().getFullYear()} Quantum Blaze. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs hover:text-sky-400 transition-colors"
                style={{ color: "var(--text-muted)" }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
