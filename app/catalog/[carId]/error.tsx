"use client";

import Button from "@/components/Button/Button";
import PageMessage from "@/components/PageMessage/PageMessage";

interface CarErrorProps {
  reset: () => void;
}

export default function CarError({ reset }: CarErrorProps) {
  return (
    <PageMessage
      title="Something went wrong"
      text="We couldn't load the car details. Please try again."
    >
      <Button variant="outline" onClick={reset}>
        Try again
      </Button>
    </PageMessage>
  );
}
