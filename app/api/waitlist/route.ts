import { waitlistSchema } from "@/lib/forms";
import { createFormRoute } from "@/lib/mail";

export const POST = createFormRoute(waitlistSchema, (values) => ({
  from: "Loupe Fellowship waitlist",
  subject: `New fellowship waitlist sign-up: ${values.fullName}`,
  heading: "New fellowship waitlist sign-up",
  rows: [
    ["Name", values.fullName],
    ["Email", values.email],
    ["University", values.university],
  ],
  messageLabel: "What they’d like to be able to build",
  message: values.goal,
  replyTo: values.email,
}));
