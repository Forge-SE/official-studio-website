import { careersSchema } from "@/lib/forms";
import { createFormRoute } from "@/lib/mail";

export const POST = createFormRoute(careersSchema, (values) => ({
  from: "Loupe careers form",
  subject: `New application: ${values.role} - ${values.fullName}`,
  heading: "New career application",
  rows: [
    ["Role", values.role],
    ["Name", values.fullName],
    ["Email", values.email],
    ["Portfolio or GitHub", values.portfolio],
  ],
  messageLabel: "Something they made recently",
  message: values.message,
  replyTo: values.email,
}));
