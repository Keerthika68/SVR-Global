import React from "react";
import Head from "next/head";
import Contactinfo from "../../components/contactinfo/ContactInfo";
import Forms from "../../components/contactinfo/form";
import Map from "../../components/Map/Map";
import Breadcrumb from "@/components/_components/Breadcrumb";

export const metadata = {
  title: "Contact Us | SVRGlobal Solutions",
  description:
    "Contact SVRGlobal Solutions for inquiries about AI, automation, and IT services. We’re here to help you innovate.",
  keywords: "Contact SVRGlobal Solutions, Support, Customer Service, Inquiries",
  robots: "index,follow",
  viewport: "width=device-width, initial-scale=1.0",
  canonical: "http://103.174.10.46:8092/contact",
  openGraph: {
    title: "Contact Us | SVR Global Solutions",
    description:
      "Contact SVRGlobal Solutions for inquiries about AI, automation, and IT services. We’re here to help you innovate.",
    url: "http://103.174.10.46:8092/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | SVR Global Solutions",
    description:
      "Contact SVRGlobal Solutions for inquiries about AI, automation, and IT services. We’re here to help you innovate.",
  },
};

const page = () => {
  // JSON-LD structured data for ContactPoint schema
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SVR Global Solutions",
    url: "http://103.174.10.46:8092/contact",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-1234567890",
      contactType: "customer support",
      email: "support@svrglobalsolutions.com",
      areaServed: "IN",
      availableLanguage: ["English"],
    },
  };

  return (
    <>
      <Head>
        {/* Canonical link */}
        <link rel="canonical" href="http://103.174.10.46:8092/contact" />

        {/* Structured data JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <Breadcrumb />
      <Contactinfo />
      <Map />
      {/* <Clientgrid /> */}
      <Forms />
    </>
  );
};

export default page;
