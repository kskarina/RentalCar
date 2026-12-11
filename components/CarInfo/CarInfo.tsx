import type { IconType } from "react-icons";
import {
  BsCalendar2Week,
  BsCarFront,
  BsCheckCircle,
  BsFuelPump,
  BsGear,
  BsGeoAlt,
} from "react-icons/bs";
import { PiRoadHorizon } from "react-icons/pi";
import type { Car } from "@/types/car";
import css from "./CarInfo.module.css";

interface InfoItem {
  icon: IconType;
  text: string;
}

interface InfoSectionProps {
  title: string;
  items: InfoItem[];
}

const InfoSection = ({ title, items }: InfoSectionProps) => (
  <section className={css.section}>
    <h2 className={css.sectionTitle}>{title}</h2>
    <ul className={css.list}>
      {items.map(({ icon: Icon, text }, index) => (
        <li key={index} className={css.item}>
          <Icon className={css.icon} aria-hidden="true" />
          {text}
        </li>
      ))}
    </ul>
  </section>
);

interface CarInfoProps {
  car: Car;
}

const CarInfo = ({ car }: CarInfoProps) => {
  const {
    brand,
    model,
    year,
    type,
    stockNumber,
    rentalPrice,
    description,
    fuelConsumption,
    engine,
    mileage,
    rentalConditions,
    features,
    location,
  } = car;

  const conditions = rentalConditions.map((text) => ({
    icon: BsCheckCircle,
    text,
  }));

  const specifications = [
    { icon: BsCalendar2Week, text: `Year: ${year}` },
    { icon: BsCarFront, text: `Type: ${type}` },
    { icon: BsFuelPump, text: `Fuel Consumption: ${fuelConsumption}` },
    { icon: BsGear, text: `Engine: ${engine}` },
    { icon: PiRoadHorizon, text: `Mileage: ${mileage} km` },
  ];

  const accessories = features.map((text) => ({
    icon: BsCheckCircle,
    text,
  }));

  return (
    <article className={css.card}>
      <div className={css.summary}>
        <div className={css.header}>
          <div className={css.titleRow}>
            <h1 className={css.title}>
              {brand} {model}, {year}
            </h1>
            <p className={css.article}>Article: {stockNumber}</p>
          </div>
          <div className={css.meta}>
            <p className={css.location}>
              <BsGeoAlt className={css.icon} aria-hidden="true" />
              {location.city}, {location.country}
            </p>
            <p className={css.price}>${rentalPrice}</p>
          </div>
        </div>
        <p>{description}</p>
      </div>
      <div className={css.sections}>
        <InfoSection title="Rental Conditions:" items={conditions} />
        <hr className={css.divider} />
        <InfoSection title="Car Specifications:" items={specifications} />
        <hr className={css.divider} />
        <InfoSection title="Features" items={accessories} />
      </div>
    </article>
  );
};

export default CarInfo;
