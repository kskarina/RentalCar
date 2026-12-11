import type { Metadata } from "next";

export const SITE_NAME = "RentalCar";
export const SITE_URL = "https://rental-car-gamma-lyart.vercel.app";
export const SITE_DESCRIPTION =
  "Rent a car for your next trip: browse the catalog and book online.";

// The preview image of the pages that have no photo of their own
const DEFAULT_IMAGE = "/hero.jpg";

interface SocialMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

// Open Graph and Twitter tags for link previews. A page that sets openGraph or
// twitter replaces the ones of the layout, so every page passes the full set
export const getSocialMetadata = ({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
}: SocialMetadataOptions): Pick<Metadata, "openGraph" | "twitter"> => ({
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: path,
    title,
    description,
    images: [{ url: image, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
});
