export function getSeoMetadata({
  title,
  description,
  keywords,
  url,
  image = "http://103.174.10.46:8092/svrlogo.png",
  author = "SVRGlobal Solutions",
  type = "website",
  twitterHandle = "@SVRGlobal",
  robots = "index,follow",
  structuredDataType = "Organization",
  structuredDataExtra = {},
} = {}) {
  const jsonLdBase = {
    "@context": "https://schema.org",
    "@type": structuredDataType,
    name: author,
    url,
    logo: image,
    description,
    ...structuredDataExtra,
  };

  return {
    title,
    description,
    keywords,
    authors: [{ name: author }],
    openGraph: {
      title,
      description,
      url,
      siteName: author,
      images: [{ url: image, alt: description }],
      locale: "en_US",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      site: twitterHandle,
    },
    metadataBase: new URL(url),
    icons: {
      icon: "/favicon.ico",
    },
    alternates: {
      canonical: url,
    },
    robots,
    other: {
      jsonLd: jsonLdBase,
    },
  };
}
