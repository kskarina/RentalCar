"use client";

import { useId, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import { fetchCarsFiltersOptions } from "@/lib/api";
import type { CarsFilters } from "@/types/car";
import Button from "@/components/Button/Button";
import Select from "@/components/Select/Select";
import css from "./CatalogFilters.module.css";

interface CatalogFiltersProps {
  onSearch: (filters: CarsFilters) => void;
  onReset: () => void;
}

const PRICE_STEP = 10;

const getPriceOptions = (min: number, max: number): string[] => {
  const options: string[] = [];

  for (let price = min; price <= max; price += PRICE_STEP) {
    options.push(String(price));
  }

  return options;
};

const CatalogFilters = ({ onSearch, onReset }: CatalogFiltersProps) => {
  const mileageLabelId = useId();

  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [minMileage, setMinMileage] = useState("");
  const [maxMileage, setMaxMileage] = useState("");
  const [error, setError] = useState("");

  const { data: options } = useQuery({
    queryKey: ["cars-filters"],
    queryFn: fetchCarsFiltersOptions,
    staleTime: Infinity,
  });

  const priceOptions = options
    ? getPriceOptions(options.price.min, options.price.max)
    : [];

  const handleMileageChange =
    (setValue: (value: string) => void) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setValue(event.target.value.replace(/\D/g, ""));
      setError("");
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (minMileage && maxMileage && Number(minMileage) > Number(maxMileage)) {
      setError("Minimum mileage cannot be greater than maximum");
      return;
    }

    const filters: CarsFilters = {};

    if (brand) filters.brand = brand;
    if (price) filters.price = Number(price);
    if (minMileage) filters.minMileage = Number(minMileage);
    if (maxMileage) filters.maxMileage = Number(maxMileage);

    setError("");
    onSearch(filters);
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <div className={css.row}>
        <Select
          className={css.brand}
          label="Car brand"
          placeholder="Choose a brand"
          options={options?.brands ?? []}
          value={brand}
          onChange={setBrand}
        />
        <Select
          className={css.price}
          label="Price/ 1 hour"
          placeholder="Choose a price"
          options={priceOptions}
          value={price}
          onChange={setPrice}
          formatValue={(value) => `To $${value}`}
        />
        <div
          className={css.mileageField}
          role="group"
          aria-labelledby={mileageLabelId}
        >
          <span id={mileageLabelId} className={css.label}>
            Car mileage / km
          </span>
          <div className={css.mileage}>
            <input
              className={clsx(css.input, css.inputFrom)}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={7}
              placeholder="From"
              aria-label="Mileage from"
              value={minMileage}
              onChange={handleMileageChange(setMinMileage)}
            />
            <input
              className={clsx(css.input, css.inputTo)}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={7}
              placeholder="To"
              aria-label="Mileage to"
              value={maxMileage}
              onChange={handleMileageChange(setMaxMileage)}
            />
          </div>
          {error && (
            <p className={css.error} role="alert">
              {error}
            </p>
          )}
        </div>
        <Button className={css.search} type="submit">
          Search
        </Button>
      </div>
      <button className={css.clear} type="button" onClick={onReset}>
        Clear filters
      </button>
    </form>
  );
};

export default CatalogFilters;
