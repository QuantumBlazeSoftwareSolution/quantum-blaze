"use client";

import { motion } from "framer-motion";
import {
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiPostgresql,
  SiElectron,
  SiFlutter,
  SiFirebase,
  SiTailwindcss,
  SiDocker,
  SiWordpress,
  SiVercel,
  SiFramer
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import { IconType } from "react-icons";

interface TechStackProps {
  techStack: string[];
}

// Map tech names to React Icons and clean display names
const techIconsMap: Record<string, { icon: IconType; color: string }> = {
  "next.js": { icon: SiNextdotjs, color: "hover:text-white" },
  react: { icon: SiReact, color: "hover:text-[#61DAFB]" },
  "node.js": { icon: SiNodedotjs, color: "hover:text-[#339933]" },
  postgresql: { icon: SiPostgresql, color: "hover:text-[#4169E1]" },
  electron: { icon: SiElectron, color: "hover:text-[#47848F]" },
  flutter: { icon: SiFlutter, color: "hover:text-[#02569B]" },
  firebase: { icon: SiFirebase, color: "hover:text-[#FFCA28]" },
  "react native": { icon: TbBrandReactNative, color: "hover:text-[#61DAFB]" },
  "tailwind css": { icon: SiTailwindcss, color: "hover:text-[#06B6D4]" },
  aws: { icon: FaAws, color: "hover:text-[#FF9900]" },
  docker: { icon: SiDocker, color: "hover:text-[#2496ED]" },
  wordpress: { icon: SiWordpress, color: "hover:text-[#21759B]" },
  vercel: { icon: SiVercel, color: "hover:text-white" },
  "framer motion": { icon: SiFramer, color: "hover:text-[#F024B6]" }
};

export function ServiceTechStack({ techStack }: TechStackProps) {
  if (!techStack || techStack.length === 0) return null;

  return (
    <section className="bg-[#050B14] min-h-screen flex items-center justify-center py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white font-grotesk tracking-tight mb-4">
            Technologies We <span className="text-sky-400">Use</span>
          </h2>
          <p className="text-slate-400 font-light max-w-xl mx-auto leading-relaxed">
            We select production-grade frameworks and tools to build robust, scalable products.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-6 justify-center max-w-4xl mx-auto">
          {techStack.map((tech, idx) => {
            const normalized = tech.toLowerCase().trim();
            const config = techIconsMap[normalized];
            const Icon = config ? config.icon : null;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative bg-[#0A1220]/40 border border-slate-800/80 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:border-sky-500/30 hover:bg-[#0A1220]/80 hover:shadow-xl hover:shadow-sky-500/5 hover:-translate-y-1 select-none w-36 h-36"
              >
                {/* Background light reflection on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Tech Icon */}
                <div className="h-12 w-12 flex items-center justify-center">
                  {Icon ? (
                    <Icon className={`w-10 h-10 text-slate-500 transition-colors duration-300 ${config.color}`} />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-sky-400">
                      {tech[0]}
                    </div>
                  )}
                </div>

                {/* Tech Name */}
                <span className="text-sm font-semibold tracking-wide text-slate-400 group-hover:text-sky-400 transition-colors duration-300">
                  {tech}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
