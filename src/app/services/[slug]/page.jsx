import { getServiceBySlug } from "@/lib/api";
import ServiceClient from "./ServiceClient";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateMetadata({ params }) {
  const slug = params?.slug;

  if (!slug) {
    return {
      title: "Invalid Service",
      description: "Missing service identifier.",
    };
  }

  const service = await getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
      description: "The requested service does not exist.",
    };
  }

  return {
    title: service.meta_title || service.title,
    description: service.meta_description || "Service details",
    keywords: service.meta_keywords?.split(","),
    alternates: {
      canonical: service.canonical_url,
    },
    openGraph: {
      title: service.og_title || service.meta_title,
      description: service.og_description || service.meta_description,
      images: [
        {
          url: service.og_image || service.featured_image,
          alt: service.alt_text || service.title,
        },
      ],
      url: service.canonical_url,
      type: "website",
    },
    robots: service.robots_meta || "index, follow",
  };
}

export default async function ServicesSlugPage({ params }) {
  const service = await getServiceBySlug(params.slug);
  return <ServiceClient slug={params.slug} initialService={service} />;
}
