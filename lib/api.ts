import axios from "axios";
import type {
  BookingRequest,
  Car,
  CarsFilters,
  CarsFiltersOptions,
  CarsResponse,
} from "@/types/car";

const api = axios.create({
  baseURL: "https://car-rental-api.goit.study",
});

export const CARS_PER_PAGE = 12;

interface FetchCarsParams extends CarsFilters {
  page: number;
}

export const fetchCars = async ({
  page,
  ...filters
}: FetchCarsParams): Promise<CarsResponse> => {
  const { data } = await api.get<CarsResponse>("/cars", {
    params: { ...filters, page, perPage: CARS_PER_PAGE },
  });
  return data;
};

export const fetchCarsFiltersOptions =
  async (): Promise<CarsFiltersOptions> => {
    const { data } = await api.get<CarsFiltersOptions>("/cars/filters");
    return data;
  };

export const fetchCarById = async (id: string): Promise<Car> => {
  const { data } = await api.get<Car>(`/cars/${encodeURIComponent(id)}`);
  return data;
};

export const createBookingRequest = async (
  carId: string,
  request: BookingRequest,
): Promise<void> => {
  await api.post(
    `/cars/${encodeURIComponent(carId)}/booking-requests`,
    request,
  );
};
