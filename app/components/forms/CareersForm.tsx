"use client";

import { careersSchema } from "@/lib/forms";
import { OPEN_ROLES } from "@/lib/roles";
import { Field, SubmitRow } from "./Field";
import { useSubmitForm } from "./useSubmitForm";

const ROLE_TITLES = OPEN_ROLES.map(({ title }) => title);

export function CareersForm() {
  const { formik, status } = useSubmitForm({
    endpoint: "/api/careers",
    initialValues: {
      role: ROLE_TITLES[0],
      fullName: "",
      email: "",
      portfolio: "",
      message: "",
    },
    schema: careersSchema,
    successMessage:
      "Got it, thank you. A person will read this and reply, whatever the answer is.",
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate>
      <Field formik={formik} name="role" label="Role" options={ROLE_TITLES} />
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
      <Field
        formik={formik}
        name="portfolio"
        label="Portfolio or GitHub (optional)"
      />
      <Field
        formik={formik}
        name="message"
        label="Tell us about one thing you made recently. Which small detail are you proudest of?"
        rows={4}
      />
      <SubmitRow
        label="Send application"
        sending={formik.isSubmitting}
        status={status}
      />
    </form>
  );
}
