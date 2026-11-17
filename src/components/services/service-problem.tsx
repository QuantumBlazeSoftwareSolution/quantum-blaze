"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { Problem } from "@/lib/service-data";

interface ServiceProblemProps {
  problems: Problem[];
}

export function ServiceProblem({ problems }: ServiceProblemProps) {
  return (
    <section className="bg-white min-h-screen flex items-center justify-center py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 text-center font-grotesk"
        >
          Why You Need This
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map((problem, idx) => {
            const Icon = (LucideIcons as any)[problem.icon] || LucideIcons.AlertCircle;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-50 border border-slate-200 rounded-xl p-6"
              >
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-slate-200 mb-4 text-sky-600 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 font-grotesk">{problem.title}</h3>
                <p className="text-slate-600 font-inter">{problem.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
