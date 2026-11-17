import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServiceHero } from "./service-hero";
import { ServiceProblem } from "./service-problem";
import { ServiceSolution } from "./service-solution";
import { ServicePortfolio } from "./service-portfolio";
import { ServiceTechStack } from "./service-tech-stack";
import { ServicePricing } from "./service-pricing";
import { ServiceFaq } from "./service-faq";
import { ServiceCta } from "./service-cta";

import type { ServiceData } from "@/lib/service-data";

interface ServicePageLayoutProps {
  data: ServiceData;
}

export function ServicePageLayout({ data }: ServicePageLayoutProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.title,
    description: data.description,
    provider: {
      "@type": "Organization",
      name: "Quantum Blaze",
      url: "https://quantumblaze.lk",
    },
    serviceType: data.title,
  };

  return (
    <div className="min-h-screen bg-[#050B14] text-slate-100 selection:bg-sky-500/20 selection:text-sky-400">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />
      <main>
        {/* Dark */}
        <ServiceHero
          headline={data.headline}
          subHeadline={data.subHeadline}
          description={data.description}
        />

        {/* White */}
        {data.problems.length > 0 && (
          <ServiceProblem problems={data.problems} />
        )}

        {/* Dark */}
        {data.features.length > 0 && (
          <ServiceSolution features={data.features} />
        )}

        {/* White */}
        {data.relatedProjectSlugs.length > 0 && (
          <ServicePortfolio relatedProjectSlugs={data.relatedProjectSlugs} />
        )}

        {/* Dark */}
        {data.techStack.length > 0 && (
          <ServiceTechStack techStack={data.techStack} />
        )}

        {/* White */}
        {data.pricing.length > 0 && (
          <ServicePricing pricing={data.pricing} />
        )}

        {/* Dark */}
        {data.faqs.length > 0 && <ServiceFaq faqs={data.faqs} />}

        {/* Dark */}
        <ServiceCta title={data.title} serviceSlug={data.slug} />
      </main>
      <Footer />
    </div>
  );
}
