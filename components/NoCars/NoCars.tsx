import Image from "next/image";
import Button from "@/components/Button/Button";
import css from "./NoCars.module.css";

interface NoCarsProps {
  onReset: () => void;
}

const NoCars = ({ onReset }: NoCarsProps) => (
  <div className={css.wrapper}>
    <Image
      className={css.image}
      src="/no-cars.png"
      alt=""
      width={414}
      height={388}
    />
    <div className={css.text}>
      <h2 className={css.title}>No cars found</h2>
      <p>
        We couldn&apos;t find any cars that match your current filters. Try
        changing your search criteria or reset the filters.
      </p>
    </div>
    <Button className={css.button} variant="outline" onClick={onReset}>
      Reset filters
    </Button>
  </div>
);

export default NoCars;
