"use client";

import { useFormik, type FormikValues } from "formik";
import { useState } from "react";
import type { AnyObjectSchema } from "yup";
import { CONTACT } from "@/lib/site";

type SubmitFormOptions<Values> = {
  endpoint: string;
  initialValues: Values;
  schema: AnyObjectSchema;
  successMessage: string;
};

const FAILURE_MESSAGE = `That didn’t send. Please try again, or email ${CONTACT.email}.`;

/** Formik form that posts to one of the site's form routes. */
export function useSubmitForm<Values extends FormikValues>({
  endpoint,
  initialValues,
  schema,
  successMessage,
}: SubmitFormOptions<Values>) {
  const [status, setStatus] = useState("");

  const formik = useFormik<Values>({
    initialValues,
    validationSchema: schema,
    onSubmit: async (values, { resetForm }) => {
      setStatus("");

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.error);

        resetForm();
        setStatus(successMessage);
      } catch {
        setStatus(FAILURE_MESSAGE);
      }
    },
  });

  return { formik, status };
}
