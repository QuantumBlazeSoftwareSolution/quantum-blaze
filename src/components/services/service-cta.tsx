"use client";

import { motion } from "framer-motion";
import { GlowButton } from "@/components/ui/GlowButton";

interface CtaProps {
  title: string;
  serviceSlug?: string;
}

export function ServiceCta({ title, serviceSlug }: CtaProps) {
  return (
    <section className="bg-[#050B14] border-t border-slate-800 min-h-screen flex items-center justify-center py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white font-grotesk tracking-tight mb-6">
            Ready to Build Your {title}?
          </h2>
          <p className="text-lg md:text-xl text-slate-400 font-light mb-10">
            Let&apos;s discuss your project. Free consultation, no obligations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <GlowButton
              size="lg"
              onClick={() => (window.location.href = "/contact")}
            >
              Get in Touch
            </GlowButton>
            <a
              href="tel:+94788056838"
              className="text-slate-400 hover:text-sky-400 transition-colors duration-200"
            >
              Or call us: +94 78 805 6838
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
