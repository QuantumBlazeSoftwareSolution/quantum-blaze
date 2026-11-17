import type { Metadata } from "next";
import { servicesData } from "@/lib/service-data";
import { ServicePageLayout } from "@/components/services/service-page-layout";

const data = servicesData.find((s) => s.slug === "saas-development")!;

export const metadata: Metadata = {
  title: data.seo.title,
  description: data.seo.description,
  openGraph: {
    title: data.seo.title,
    description: data.seo.description,
    url: "https://quantumblaze.lk/saas-development",
    siteName: "Quantum Blaze",
    type: "website",
  },
};

export default function SaaSDevelopmentPage() {
  return <ServicePageLayout data={data} />;
}
