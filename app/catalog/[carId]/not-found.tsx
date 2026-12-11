import ButtonLink from "@/components/Button/ButtonLink";
import PageMessage from "@/components/PageMessage/PageMessage";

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
