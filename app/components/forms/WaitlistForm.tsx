"use client";

import { waitlistSchema } from "@/lib/forms";
import { Field, SubmitRow } from "./Field";
import { useSubmitForm } from "./useSubmitForm";

export function WaitlistForm() {
  const { formik, status } = useSubmitForm({
    endpoint: "/api/waitlist",
    initialValues: { fullName: "", email: "", university: "", goal: "" },
    schema: waitlistSchema,
    successMessage:
      "You’re on the list. We’ll email you on 4 July when applications open, and only about the fellowship.",
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate>
      <Field
        formik={formik}
        name="fullName"
        label="Name"
        autoComplete="name"
        required
      />
      <Field
        formik={formik}
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        required
      />
      <Field formik={formik} name="university" label="University" />
      <Field
        formik={formik}
        name="goal"
        label="What would you like to be able to build?"
        rows={3}
      />
      <SubmitRow
        label="Join the waitlist"
        sending={formik.isSubmitting}
        status={status}
      />
    </form>
  );
}
