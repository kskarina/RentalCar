# RentalCar

A frontend for a car rental service. Browse the catalog, filter cars by brand, price and mileage, open a car to see its full details and send a booking request.

**Live demo:** [https://rental-car-gamma-lyart.vercel.app](https://rental-car-gamma-lyart.vercel.app)

## Features

- **Home page** with a hero section and a button that leads to the catalog.
- **Catalog** with filtering on the backend side: brand, maximum price per hour and a mileage range. Cars are loaded 12 at a time with the "Load more" button, and the selected filters stay active while more cars are loaded.
- **Catalog states:** a loader while cars are loading, a "No cars found" block with a button that resets the filters, and an error message with a "Try again" button.
- **Car card** with a "Read more" button that opens the car page in a new tab.
- **Car details page** with one photo, rental conditions, specifications and features.
- **Booking form** with validation (Formik and Yup). The request is sent to the backend, and a notification shows the result.
- **Not found and error pages** for a car that does not exist or cannot be loaded.
- Page titles and descriptions, Open Graph and Twitter tags for link previews, and a favicon.
- Desktop-first layout: the catalog grid and the details page switch to fewer columns on narrower screens.

## Tech stack

- [Next.js](https://nextjs.org/) 16 (App Router), [React](https://react.dev/) 19, TypeScript
- [TanStack Query](https://tanstack.com/query) 5 (`useInfiniteQuery` for the catalog)
- [Axios](https://axios-http.com/) for HTTP requests
- [Formik](https://formik.org/) and [Yup](https://github.com/jquense/yup) for the booking form
- [react-hot-toast](https://react-hot-toast.com/) for notifications
- CSS Modules, [modern-normalize](https://github.com/sindresorhus/modern-normalize) and [React Icons](https://react-icons.github.io/react-icons/)
- Manrope font via `next/font`
- ESLint

## API

The app uses the public REST API `https://car-rental-api.goit.study` (Swagger docs: `/api-docs/`).

| Method | Endpoint | Used for |
| --- | --- | --- |
| GET | `/cars` | the catalog (`brand`, `price`, `minMileage`, `maxMileage`, `page`, `perPage`) |
| GET | `/cars/filters` | the brands and prices in the filters |
| GET | `/cars/{id}` | the car details page |
| POST | `/cars/{carId}/booking-requests` | the booking form (`name`, `email`, `comment`) |

## Getting started

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/kskarina/RentalCar.git
cd RentalCar
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are required.

| Script | Description |
| --- | --- |
| `npm run dev` | start the development server |
| `npm run build` | create a production build |
| `npm start` | run the production build |
| `npm run lint` | run ESLint |

## Project structure

```text
app/          routes (/, /catalog, /catalog/[carId]), layout, global styles, favicon
components/   UI components, each in its own folder with a CSS Module
lib/          API client, formatting and metadata helpers
types/        TypeScript types
public/       static images
```

## Author

Струпінська Каріна, GitHub: [kskarina](https://github.com/kskarina)
