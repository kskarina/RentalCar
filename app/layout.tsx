import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "modern-normalize/modern-normalize.css";
import "./globals.css";
import Header from "@/components/Header/Header";
import TanStackProvider from "@/components/TanStackProvider/TanStackProvider";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "RentalCar",
    template: "%s | RentalCar",
  },
  description:
    "Rent a car for your next trip: browse the catalog and book online.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <TanStackProvider>
          <Header />
          <main>{children}</main>
        </TanStackProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 5000,
            style: {
              maxWidth: 420,
              padding: "16px 20px",
              fontSize: 16,
              fontWeight: 500,
              lineHeight: "20px",
              color: "var(--color-main)",
              borderRadius: 12,
            },
            success: {
              iconTheme: {
                primary: "var(--color-accent)",
                secondary: "var(--color-white)",
              },
            },
            error: {
              iconTheme: {
                primary: "var(--color-error)",
                secondary: "var(--color-white)",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
