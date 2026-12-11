import Image from "next/image";
import ButtonLink from "@/components/Button/ButtonLink";
import { formatNumber } from "@/lib/format";
import type { Car } from "@/types/car";
import css from "./CarCard.module.css";

interface TagListProps {
  items: string[];
}

const TagList = ({ items }: TagListProps) => (
  <ul className={css.tagRow}>
    {items.map((item, index) => (
      <li key={index} className={css.tag} title={item}>
        {item}
      </li>
    ))}
  </ul>
);

interface CarCardProps {
  car: Car;
  isEager?: boolean;
}

const CarCard = ({ car, isEager = false }: CarCardProps) => {
  const {
    id,
    img,
    brand,
    model,
    year,
    rentalPrice,
    rentalCompany,
    type,
    mileage,
    location,
  } = car;

  return (
    <li className={css.card}>
      <div className={css.info}>
        <div className={css.imageWrapper}>
          <Image
            className={css.image}
            src={img}
            alt={`${brand} ${model}`}
            fill
            sizes="244px"
            loading={isEager ? "eager" : "lazy"}
          />
        </div>
        <div className={css.details}>
          <div className={css.titleRow}>
            <h2 className={css.title}>
              {brand} <span className={css.model}>{model}</span>, {year}
            </h2>
            <p className={css.price}>${rentalPrice}</p>
          </div>
          <div className={css.tags}>
            <TagList
              items={[location.city, location.country, rentalCompany]}
            />
            <TagList items={[type, `${formatNumber(mileage)} km`]} />
          </div>
        </div>
      </div>
      <ButtonLink
        className={css.button}
        href={`/catalog/${id}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read more
      </ButtonLink>
    </li>
  );
};

export default CarCard;
