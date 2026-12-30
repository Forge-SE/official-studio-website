"use client";

import {
  BUDGETS,
  PROJECT_STAGES,
  PROJECT_TYPES,
  projectSchema,
  TIMELINES,
} from "@/lib/forms";
import { BOOKING_URL } from "@/lib/site";
import { Chips, Field, SubmitRow } from "./Field";
import { useSubmitForm } from "./useSubmitForm";

/** Keyed by its text, so a new answer replays the pop animation. */
function FrameLabel({ answer, prompt }: { answer: string; prompt: string }) {
  return (
    <b key={answer} className={answer ? "is-new" : undefined}>
      {answer || prompt}
    </b>
  );
}

export function StartProject() {
  const { formik, status } = useSubmitForm({
    endpoint: "/api/contact",
    initialValues: {
      fullName: "",
      email: "",
      company: "",
      projectType: "",
      stage: "",
      budget: "",
      timeline: "",
      message: "",
    },
    schema: projectSchema,
    successMessage:
      "Got it. Thank you. Someone who builds things will read this and reply within two working days.",
  });
  const { projectType, stage, timeline } = formik.values;

  return (
    <div className="start-layout">
      <div>
        <h1>What are you building?</h1>
        <p className="lead">
          A few answers help us send you a useful reply. Rough is fine.
        </p>
        <p>
          Rather talk?{" "}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            <u>Book 30 minutes with an engineer.</u>
          </a>
        </p>
        <div className="answer-frames" aria-hidden="true">
          <i>
            <FrameLabel answer={projectType} prompt="What is it?" />
            <i>
              <FrameLabel answer={stage} prompt="Where is it?" />
              <i>
                <FrameLabel answer={timeline} prompt="When?" />
              </i>
            </i>
          </i>
        </div>
      </div>
      <form onSubmit={formik.handleSubmit} noValidate>
        <Field
          formik={formik}
          name="fullName"
          label="Your name"
          autoComplete="name"
          required
        />
        <Field
          formik={formik}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          hint="We’ll only use it to reply"
          required
        />
        <Field
          formik={formik}
          name="company"
          label="Company (optional)"
          autoComplete="organization"
          wide
        />
        <Chips
          formik={formik}
          name="projectType"
          legend="What is it?"
          options={PROJECT_TYPES}
        />
        <Chips
          formik={formik}
          name="stage"
          legend="Where is it today?"
          options={PROJECT_STAGES}
        />
        <Chips
          formik={formik}
          name="budget"
          legend="What could you spend? (optional)"
          options={BUDGETS}
        />
        <Chips
          formik={formik}
          name="timeline"
          legend="When do you need it?"
          options={TIMELINES}
        />
        <Field
          formik={formik}
          name="message"
          label="Tell us about it"
          rows={4}
          placeholder="Who is it for, and what worries you most about it?"
        />
        <SubmitRow
          label="Send it"
          tone="blue"
          sending={formik.isSubmitting}
          status={status}
        />
      </form>
    </div>
  );
}
