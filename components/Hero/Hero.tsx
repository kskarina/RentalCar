import Image from "next/image";
import ButtonLink from "@/components/Button/ButtonLink";
import css from "./Hero.module.css";

const Hero = () => (
  <section className={css.hero}>
    <Image
      src="/hero.jpg"
      alt=""
      fill
      preload
      sizes="100vw"
      className={css.image}
    />
    <div className={css.content}>
      <h1 className={css.title}>Find your perfect rental car</h1>
      <p className={css.subtitle}>
        Reliable and budget-friendly rentals for any journey
      </p>
      <ButtonLink href="/catalog" className={css.button}>
        View Catalog
      </ButtonLink>
    </div>
  </section>
);

export default Hero;
