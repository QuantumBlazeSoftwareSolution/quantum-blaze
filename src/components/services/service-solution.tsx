"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { Feature } from "@/lib/service-data";

interface ServiceSolutionProps {
  features: Feature[];
}

export function ServiceSolution({ features }: ServiceSolutionProps) {
  return (
    <section className="bg-[#050B14] min-h-screen flex items-center justify-center py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-white mb-16 text-center font-grotesk"
        >
          What We Build For You
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          {features.map((feature, idx) => {
            const Icon = (LucideIcons as any)[feature.icon] || LucideIcons.CheckCircle;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col border-l border-slate-800 pl-6 py-2"
              >
                <div className="mb-4 text-sky-400">
                  <Icon className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-grotesk">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-inter">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
