"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/lib/data";

interface ServicePortfolioProps {
  relatedProjectSlugs: string[];
}

export function ServicePortfolio({ relatedProjectSlugs }: ServicePortfolioProps) {
  const relatedProjects = projects.filter(project => 
    relatedProjectSlugs.includes(project.slug) || relatedProjectSlugs.includes(project.id)
  );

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
          Projects We've Delivered
        </motion.h2>

        {relatedProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col rounded-xl overflow-hidden border border-slate-200 bg-slate-50 hover:shadow-md transition-shadow duration-300"
              >
                <div className="aspect-[4/3] bg-slate-200 overflow-hidden relative">
                  {project.imageUrl ? (
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                      <span className="text-slate-400 font-medium">Project Image</span>
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 mb-1 font-grotesk">{project.title}</h3>
                  <p className="text-slate-600 mb-4 text-sm font-inter">{project.subtitle}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.slice(0, 3).map(tag => (
                      <span key={tag} className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-xs rounded-md">
                        {tag}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-xs rounded-md">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="mt-auto pt-4 border-t border-slate-200">
                    <Link 
                      href={`/projects/${project.slug}`}
                      className="text-sky-600 font-medium text-sm flex items-center group-hover:text-sky-700 transition-colors font-inter"
                    >
                      View Case Study <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center py-12 border border-slate-200 border-dashed rounded-xl"
          >
            <p className="text-slate-500 font-inter">Exciting case studies coming soon.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
