import Image from "next/image";
import clsx from "clsx";
import BookingForm from "@/components/BookingForm/BookingForm";
import CarInfo from "@/components/CarInfo/CarInfo";
import type { Car } from "@/types/car";
import css from "./CarDetails.module.css";

interface CarDetailsProps {
  car: Car;
}

// The info comes first in the markup (the h1 leads the page). On a wide screen
// the photo and the form stand on its left, on a narrow one the order is
// photo, info, form
const CarDetails = ({ car }: CarDetailsProps) => (
  <div className={clsx("container", css.layout)}>
    <div className={css.info}>
      <CarInfo car={car} />
    </div>
    <div className={css.media}>
      <div className={css.photo}>
        <Image
          className={css.image}
          src={car.img}
          alt={`${car.brand} ${car.model}`}
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 640px"
        />
      </div>
      <div className={css.booking}>
        <BookingForm carId={car.id} />
      </div>
    </div>
  </div>
);

export default CarDetails;
