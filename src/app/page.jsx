import { getSeoMetadata } from "@/components/_components/Seo";
import ServiceSection from "@/components/Services/ServiceSection";
import OurIt from "@/components/ourit/OurItCard";
import Contactsection from "@/components/Contact/Contactsection";
import Clientgrid from "@/components/client/ClientsGrid";
import Clientheading from "@/components/client/ClientsHeading";
import HeroSection from "@/components/HeroSection/HeroSection";
import WorkingProcess from "@/components/workingProcess/WorkingProcess";
import BlogImage from "@/components/blogimage/blog";
import  ImageSwiper from "@/components/ImageSwipper/page"

export const metadata = getSeoMetadata({
  title: "AI-Powered Digital Transformation | SVR Global IT Solutions",
  description:
    "Unlock growth with AI, cloud, DevOps, and custom software solutions. Serving Asia, Australia & the Middle East. Start your free consultation today.",
  keywords:
   [
    // Short-Tail
    "AI development",
    "Cloud services",
    "IT consulting",
    "Software solutions",
    "App development",
    "Digital transformation",
    // Mid-Tail
    "AI and machine learning solutions",
    "Cloud infrastructure and DevOps",
    "Web and mobile app development",
    "Enterprise software integration",
    "Business intelligence tools",
    "MVP development for startups",
    "IT solutions for Middle East businesses",
    "AI software company Australia",
    // Long-Tail
    "AI-powered IT solutions for businesses in Asia-Pacific",
    "Custom web and mobile app development in Dubai",
    "Scalable DevOps and cloud automation services in Australia",
    "AI and predictive analytics for enterprises in Singapore",
    "Digital transformation consulting for Middle East companies",
    "API integration and automation for enterprise CRMs and ERPs",
    "MVP development services for tech startups in Sydney",
    "Data analytics and dashboard solutions for strategic decisions",
    "Secure cloud migration and CI/CD pipeline implementations",
  ],

  url: "http://103.174.10.46:8092/",
  robots: "index,follow",
    openGraph: {
    title: "AI-Powered Digital Transformation | SVR Global IT Solutions",
    description:
      "Unlock growth with AI, cloud, DevOps, and custom software solutions. Serving Asia, Australia & the Middle East.",
    url: "http://103.174.10.46:8092/",
    siteName: "SVR Global Solutions",
     images: [
      {
        url: "https://svrglobalsolutions.com/public/image/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "SVR Global Solutions OG Banner",
      },
    ],
    locale: "en_US",
    type: "website",
    },

    twitter: {
    card: "summary_large_image",
    title: "AI-Powered Digital Transformation | SVR Global IT Solutions",
    description:
      "Unlock growth with AI, cloud, DevOps, and custom software solutions. Serving Asia, Australia & the Middle East.",
        images: ["https://svrglobalsolutions.com/public/image/og-banner.jpg"], 
  },
  alternates: {
    canonical: "http://103.174.10.46:8092/",
     },
  structuredDataExtra: {
    sameAs: [
      "https://www.facebook.com/SVRGlobalSolutions",
      "https://twitter.com/SVRGlobal",
      "https://linkedin.com/company/svrglobalsolutions",
    ],
  },
});



export default function Home() {
  return (
    <main>
      <HeroSection />
      <OurIt />
      <WorkingProcess />
      <BlogImage />
      <ServiceSection />
      <Contactsection />
      <Clientheading />
      {/* <Clientgrid /> */}
        <ImageSwiper />
    </main>
  );
}
