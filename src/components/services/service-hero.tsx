"use client";

import { motion } from "framer-motion";
import { GlowButton } from "@/components/ui/GlowButton";

interface ServiceHeroProps {
  headline: string;
  subHeadline: string;
  description: string;
  ctaText?: string;
}

export function ServiceHero({ headline, subHeadline, description, ctaText = "Get Started" }: ServiceHeroProps) {
  const words = headline.split(" ");
  const lastWord = words.pop();
  const firstPart = words.join(" ");

  return (
    <section className="bg-[#050B14] min-h-screen flex items-center justify-center pt-24 pb-12 text-center relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-slate-400 mb-4 font-medium uppercase tracking-widest text-sm"
        >
          {subHeadline}
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 font-grotesk tracking-tight"
        >
          {firstPart} <span className="text-sky-400">{lastWord}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center"
        >
          <GlowButton variant="solid" onClick={() => (window.location.href = "/contact")}>{ctaText}</GlowButton>
        </motion.div>
      </div>
    </section>
  );
}
