import type { Metadata } from "next";
import Catalog from "@/components/Catalog/Catalog";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Choose a rental car by brand, price and mileage and book it online.",
};

export default function CatalogPage() {
  return (
    <>
      <h1 className="visually-hidden">Car catalog</h1>
      <Catalog />
    </>
  );
}
