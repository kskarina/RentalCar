import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isAxiosError } from "axios";
import CarDetails from "@/components/CarDetails/CarDetails";
import { fetchCarById } from "@/lib/api";
import { getSocialMetadata } from "@/lib/metadata";

interface CarPageProps {
  params: Promise<{ carId: string }>;
}

// The page and its metadata need the same car: request it only once
const getCar = cache(async (carId: string) => {
  try {
    return await fetchCarById(carId);
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
});

export async function generateMetadata({
  params,
}: CarPageProps): Promise<Metadata> {
  const { carId } = await params;

  try {
    const car = await getCar(carId);

    if (!car) {
      return { title: "Car not found" };
    }

    const title = `${car.brand} ${car.model}, ${car.year}`;

    return {
      title,
      description: car.description,
      ...getSocialMetadata({
        title,
        description: car.description,
        path: `/catalog/${car.id}`,
        image: car.img,
      }),
    };
  } catch {
    // The page itself shows the error state
    return { title: "Something went wrong" };
  }
}

export default async function CarPage({ params }: CarPageProps) {
  const { carId } = await params;
  const car = await getCar(carId);

  if (!car) {
    notFound();
  }

  return <CarDetails car={car} />;
}
