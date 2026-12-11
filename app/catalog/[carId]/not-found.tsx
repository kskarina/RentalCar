import type { Metadata } from "next";
import ButtonLink from "@/components/Button/ButtonLink";
import PageMessage from "@/components/PageMessage/PageMessage";

// The page's own metadata is not used when it ends in notFound()
export const metadata: Metadata = {
  title: "Car not found",
};

export default function CarNotFound() {
  return (
    <PageMessage
      title="Car not found"
      text="We couldn't find that car. It may have been removed."
    >
      <ButtonLink href="/catalog">Back to catalog</ButtonLink>
    </PageMessage>
  );
}
