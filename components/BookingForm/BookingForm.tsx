"use client";

import { Form, Formik, type FormikHelpers } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { createBookingRequest } from "@/lib/api";
import Button from "@/components/Button/Button";
import FormField from "@/components/FormField/FormField";
import css from "./BookingForm.module.css";

interface BookingFormValues {
  name: string;
  email: string;
  comment: string;
}

interface BookingFormProps {
  carId: string;
}

const initialValues: BookingFormValues = {
  name: "",
  email: "",
  comment: "",
};

const NAME_ERROR = "Please enter your name.";
const EMAIL_ERROR = "Please enter your email.";

const validationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, NAME_ERROR)
    .matches(/^\p{L}[\p{L}\s'’.-]*$/u, NAME_ERROR)
    .required(NAME_ERROR),
  email: Yup.string()
    .trim()
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, EMAIL_ERROR)
    .required(EMAIL_ERROR),
  comment: Yup.string().trim(),
});

const BookingForm = ({ carId }: BookingFormProps) => {
  const handleSubmit = async (
    { name, email, comment }: BookingFormValues,
    { resetForm }: FormikHelpers<BookingFormValues>,
  ) => {
    try {
      await createBookingRequest(carId, {
        name: name.trim(),
        email: email.trim(),
        comment: comment.trim() || undefined,
      });
      toast.success(
        "Your booking request has been sent. We will contact you soon.",
      );
      resetForm();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section className={css.card}>
      <div className={css.heading}>
        <h2 className={css.title}>Book your car now</h2>
        <p className={css.subtitle}>
          Stay connected! We are always ready to help you.
        </p>
      </div>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className={css.form} noValidate>
            <div className={css.fields}>
              <FormField
                name="name"
                label="Name"
                autoComplete="name"
                isRequired
              />
              <FormField
                name="email"
                label="Email"
                type="email"
                autoComplete="email"
                isRequired
              />
              <FormField name="comment" label="Comment" isMultiline />
            </div>
            <Button
              className={css.submit}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send"}
            </Button>
          </Form>
        )}
      </Formik>
    </section>
  );
};

export default BookingForm;
