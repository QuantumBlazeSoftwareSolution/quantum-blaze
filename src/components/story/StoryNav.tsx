"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  { label: "POS & Billing Systems", href: "/pos-system" },
  { label: "Web Applications", href: "/web-apps" },
  { label: "Mobile Apps", href: "/mobile-apps" },
  { label: "Business Websites", href: "/websites" },
  { label: "SaaS Products", href: "/saas-development" },
];

const underlineClass =
  "relative inline-flex items-center gap-1.5 py-1.5 text-sm font-medium transition-colors hover:text-[var(--s-accent)] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[var(--s-accent)] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100";

export function StoryNav() {
  const [pastHero, setPastHero] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px" }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [servicesOpen]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || pastHero || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        pastHero ? "" : "story-dark"
      } ${scrolled && !open ? "backdrop-blur-md" : ""}`}
      style={{
        background: open
          ? "var(--s-bg)"
          : solid
            ? "color-mix(in srgb, var(--s-bg) 82%, transparent)"
            : "transparent",
        borderBottom: "1px solid var(--s-border)",
      }}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 md:px-10"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="Quantum Blaze home"
        >
          <span
            className="text-xl font-semibold tracking-tight"
            style={{ color: "var(--s-text)" }}
          >
            Quantum Blaze
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          <li>
            <a
              href={navLinks[0].href}
              className={underlineClass}
              style={{ color: "var(--s-text-2)" }}
            >
              {navLinks[0].label}
            </a>
          </li>

          <li
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((v) => !v)}
              className={`${underlineClass} ${
                servicesOpen ? "after:scale-x-100" : ""
              }`}
              style={{
                color: servicesOpen ? "var(--s-accent)" : "var(--s-text-2)",
              }}
            >
              <span>Services</span>
              <ChevronDown
                size={14}
                aria-hidden
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-3">
                <div
                  className="w-64 rounded-xl border p-2 shadow-xl"
                  style={{
                    background: "var(--s-bg)",
                    borderColor: "var(--s-border)",
                  }}
                >
                  <ul role="menu" aria-label="Services">
                    {serviceLinks.map((service) => (
                      <li key={service.href} role="none">
                        <Link
                          role="menuitem"
                          href={service.href}
                          onClick={() => setServicesOpen(false)}
                          className="block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--s-accent-soft)] hover:text-[var(--s-accent)]"
                          style={{ color: "var(--s-text-2)" }}
                        >
                          {service.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </li>

          {navLinks.slice(1).map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={underlineClass}
                style={{ color: "var(--s-text-2)" }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border"
            style={{ borderColor: "var(--s-border)", color: "var(--s-text)" }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="mx-auto h-[calc(100dvh-5rem)] max-w-7xl overflow-y-auto px-6 pb-10 pt-6 lg:hidden"
          style={{ background: "var(--s-bg)" }}
        >
          <ul className="flex flex-col">
            <li>
              <a
                href={navLinks[0].href}
                onClick={() => setOpen(false)}
                className="block border-b py-5 text-2xl font-medium"
                style={{ borderColor: "var(--s-border)", color: "var(--s-text)" }}
              >
                {navLinks[0].label}
              </a>
            </li>

            <li className="border-b" style={{ borderColor: "var(--s-border)" }}>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((v) => !v)}
                className="flex w-full items-center justify-between py-5 text-left text-2xl font-medium"
                style={{ color: "var(--s-text)" }}
              >
                <span>Services</span>
                <ChevronDown
                  size={20}
                  aria-hidden
                  className={`transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <ul className="space-y-2 pb-5 pl-3">
                  {serviceLinks.map((service) => (
                    <li key={service.href}>
                      <Link
                        href={service.href}
                        onClick={() => setOpen(false)}
                        className="block py-2 text-base font-medium transition-colors hover:text-[var(--s-accent)]"
                        style={{ color: "var(--s-text-2)" }}
                      >
                        {service.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {navLinks.slice(1).map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b py-5 text-2xl font-medium"
                  style={{ borderColor: "var(--s-border)", color: "var(--s-text)" }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
