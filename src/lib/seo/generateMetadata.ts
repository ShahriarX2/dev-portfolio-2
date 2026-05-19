import type { Metadata } from "next";

import { siteConfig } from "./metadata";

type MetadataProps = {
  title?: string;
  description?: string;
  image?: string;
};

export function generateMetadata({
  title,
  description,
  image,
}: MetadataProps = {}): Metadata {
  const metaTitle = title || siteConfig.title;

  const metaDescription = description || siteConfig.description;

  const metaImage = image || siteConfig.ogImage;

  return {
    title: metaTitle,

    description: metaDescription,

    keywords: siteConfig.keywords,

    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: siteConfig.url,
      siteName: siteConfig.name,
      images: [
        {
          url: metaImage,
        },
      ],
      locale: "en_US",
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [metaImage],
    },
  };
}
