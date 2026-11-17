"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import type { PricingTier } from "@/lib/service-data";

interface PricingProps {
  pricing: PricingTier[];
}

export function ServicePricing({ pricing }: PricingProps) {
  if (!pricing || pricing.length === 0) return null;

  return (
    <section className="bg-white min-h-screen flex items-center justify-center py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 font-grotesk tracking-tight mb-4">
            Transparent <span className="text-sky-600">Pricing</span>
          </h2>
          <p className="text-lg text-slate-500 font-light">
            Every project is unique. Here&apos;s a starting point.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {pricing.map((tier, idx) => {
            const isHighlighted = idx === 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`rounded-2xl p-8 flex flex-col ${
                  isHighlighted
                    ? "bg-slate-900 text-white border border-sky-500/30 shadow-xl shadow-sky-900/10"
                    : "bg-white text-slate-900 border border-slate-200"
                }`}
              >
                <h3
                  className={`text-xl font-bold font-grotesk mb-1 ${
                    isHighlighted ? "text-sky-400" : "text-slate-900"
                  }`}
                >
                  {tier.name}
                </h3>
                <p
                  className={`text-sm mb-4 ${
                    isHighlighted ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {tier.description}
                </p>
                <div className="mb-6">
                  <span className="text-3xl font-bold tracking-tight">
                    {tier.price}
                  </span>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <Check
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          isHighlighted ? "text-sky-400" : "text-sky-600"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          isHighlighted ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <GlowButton
                    className="w-full justify-center"
                    variant={isHighlighted ? "solid" : "outline"}
                    onClick={() => (window.location.href = "/contact")}
                  >
                    Get a Quote
                  </GlowButton>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
