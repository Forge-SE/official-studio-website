import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { ValidationError, type AnyObjectSchema, type InferType } from "yup";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

type FormEmail = {
  /** Shown as the sender's name. */
  from: string;
  subject: string;
  heading: string;
  rows: [label: string, value: string][];
  messageLabel: string;
  message: string;
  replyTo: string;
};

function renderEmail({ heading, rows, messageLabel, message }: FormEmail) {
  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding: 8px 16px 8px 0; vertical-align: top;"><strong>${escapeHtml(label)}</strong></td><td style="padding: 8px 0;">${value ? escapeHtml(value) : "&mdash;"}</td></tr>`,
    )
    .join("");
  const body = message
    ? escapeHtml(message).replace(/\n/g, "<br />")
    : "Nothing added.";

  return `
    <div style="font-family: Arial, sans-serif; color: #0A1550; line-height: 1.5; padding: 20px; background: #DCE6FF;">
      <div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 20px; padding: 28px;">
        <h2 style="margin: 0 0 16px;">${escapeHtml(heading)}</h2>
        <table style="width: 100%; border-collapse: collapse;">${tableRows}</table>
        <h3 style="margin: 20px 0 8px;">${escapeHtml(messageLabel)}</h3>
        <p style="margin: 0;">${body}</p>
      </div>
    </div>`;
}

async function sendFormEmail(email: FormEmail) {
  const { GMAIL_USER, GMAIL_PASS, TO_EMAIL } = process.env;
  if (!GMAIL_USER || !GMAIL_PASS || !TO_EMAIL) {
    throw new Error("Email configuration is incomplete.");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_PASS },
  });

  await transporter.sendMail({
    from: { name: email.from, address: GMAIL_USER },
    to: TO_EMAIL,
    replyTo: email.replyTo,
    subject: email.subject,
    html: renderEmail(email),
  });
}

/** Builds a route that checks a form and emails it to the team. */
export function createFormRoute<Schema extends AnyObjectSchema>(
  schema: Schema,
  toEmail: (values: InferType<Schema>) => FormEmail,
) {
  return async function POST(request: Request) {
    let values: InferType<Schema>;

    try {
      values = await schema.validate(await request.json(), {
        stripUnknown: true,
      });
    } catch (error) {
      const message =
        error instanceof ValidationError
          ? error.message
          : "We couldn’t read that form.";
      return NextResponse.json(
        { success: false, error: message },
        { status: 400 },
      );
    }

    try {
      await sendFormEmail(toEmail(values));
      return NextResponse.json({ success: true });
    } catch (error) {
      console.error("Form email failed to send:", error);
      return NextResponse.json(
        { success: false, error: "The form could not be sent." },
        { status: 500 },
      );
    }
  };
}
