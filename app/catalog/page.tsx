import type { Metadata } from "next";
import Catalog from "@/components/Catalog/Catalog";
import { getSocialMetadata } from "@/lib/metadata";

const title = "Catalog";
const description =
  "Choose a rental car by brand, price and mileage and book it online.";

export const metadata: Metadata = {
  title,
  description,
  ...getSocialMetadata({ title, description, path: "/catalog" }),
};

export default function CatalogPage() {
  return (
    <>
      <h1 className="visually-hidden">Car catalog</h1>
      <Catalog />
    </>
  );
}
