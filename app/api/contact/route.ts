import { projectSchema } from "@/lib/forms";
import { createFormRoute } from "@/lib/mail";

export const POST = createFormRoute(projectSchema, (values) => ({
  from: "Loupe project form",
  subject: `New project inquiry from ${values.fullName}`,
  heading: "New project inquiry",
  rows: [
    ["Name", values.fullName],
    ["Email", values.email],
    ["Company", values.company],
    ["What is it?", values.projectType],
    ["Where is it today?", values.stage],
    ["Budget", values.budget],
    ["When", values.timeline],
  ],
  messageLabel: "About the project",
  message: values.message,
  replyTo: values.email,
}));
