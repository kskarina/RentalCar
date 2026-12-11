"use client";

import { useEffect, useRef, useState } from "react";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import clsx from "clsx";
import { fetchCars } from "@/lib/api";
import type { CarsFilters } from "@/types/car";
import Button from "@/components/Button/Button";
import CarCard from "@/components/CarCard/CarCard";
import CatalogFilters from "@/components/CatalogFilters/CatalogFilters";
import Loader from "@/components/Loader/Loader";
import NoCars from "@/components/NoCars/NoCars";
import css from "./Catalog.module.css";

const Catalog = () => {
  const [filters, setFilters] = useState<CarsFilters>({});
  const [filtersKey, setFiltersKey] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const isLoadingMore = useRef(false);

  const { data, isError, isFetching, hasNextPage, fetchNextPage, refetch } =
    useInfiniteQuery({
      queryKey: ["cars", filters],
      queryFn: ({ pageParam }) => fetchCars({ ...filters, page: pageParam }),
      initialPageParam: 1,
      getNextPageParam: ({ page, totalPages }) =>
        page < totalPages ? page + 1 : undefined,
      placeholderData: keepPreviousData,
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    });

  const cars = data?.pages.flatMap((page) => page.cars) ?? [];
  const isEmpty = data !== undefined && cars.length === 0 && !isFetching;

  // After "Load more", scroll down by one row so the new cards are in view
  useEffect(() => {
    if (!isLoadingMore.current || isFetching) return;

    isLoadingMore.current = false;

    const list = listRef.current;
    const card = list?.firstElementChild;

    if (isError || !list || !card) return;

    const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
    const isReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollBy({
      top: card.getBoundingClientRect().height + gap,
      behavior: isReducedMotion ? "auto" : "smooth",
    });
  }, [isFetching, isError]);

  const handleLoadMore = () => {
    isLoadingMore.current = true;
    fetchNextPage();
  };

  const handleRetry = () => {
    if (data) {
      isLoadingMore.current = true;
      fetchNextPage();
    } else {
      refetch();
    }
  };

  const handleReset = () => {
    setFilters({});
    setFiltersKey((key) => key + 1);
  };

  return (
    <div className={css.page}>
      <CatalogFilters
        key={filtersKey}
        onSearch={setFilters}
        onReset={handleReset}
      />
      <div className={clsx("container", css.results)}>
        {cars.length > 0 && (
          <ul
            ref={listRef}
            className={clsx(css.list, isFetching && css.loading)}
            aria-busy={isFetching}
          >
            {cars.map((car, index) => (
              <CarCard key={car.id} car={car} isEager={index < 4} />
            ))}
          </ul>
        )}
        {isEmpty && <NoCars onReset={handleReset} />}
        {isError && (
          <div className={css.error} role="alert">
            <p>Something went wrong while loading the cars.</p>
            <Button variant="outline" onClick={handleRetry}>
              Try again
            </Button>
          </div>
        )}
        {hasNextPage && !isError && (
          <div className={css.loadMore}>
            <Button
              className={css.loadMoreButton}
              variant="outline"
              disabled={isFetching}
              onClick={handleLoadMore}
            >
              Load more
            </Button>
          </div>
        )}
      </div>
      {isFetching && <Loader />}
    </div>
  );
};

export default Catalog;
