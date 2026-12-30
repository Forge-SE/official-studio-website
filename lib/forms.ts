// Options and rules shared by the forms and the routes that receive them.
import * as Yup from "yup";
import { OPEN_ROLES } from "./roles";

export const PROJECT_TYPES = [
  "Web app",
  "Mobile app",
  "Software people subscribe to",
  "Advice on something we have",
  "Not sure yet",
];
export const PROJECT_STAGES = [
  "Just an idea",
  "Designed",
  "Built",
  "Live with users",
];
export const BUDGETS = [
  "Under $5k",
  "$5k to $10k",
  "$10k to $25k",
  "Over $25k",
  "Help me work it out",
];
export const TIMELINES = [
  "As soon as possible",
  "1 to 3 months",
  "3 to 6 months",
  "No rush",
];

const name = Yup.string()
  .trim()
  .max(200, "That’s a little long")
  .required("Please add your name");
const email = Yup.string()
  .trim()
  .max(254, "That’s a little long")
  .email("That email doesn’t look right")
  .required("Please add your email");
const shortText = Yup.string().trim().max(300, "That’s a little long").default("");
const longText = Yup.string()
  .trim()
  .max(5000, "Please keep this under 5,000 characters")
  .default("");
const optionalChoice = (options: string[]) =>
  Yup.string()
    .oneOf(["", ...options], "Please choose one of the options")
    .default("");

export const projectSchema = Yup.object({
  fullName: name,
  email,
  company: shortText,
  projectType: optionalChoice(PROJECT_TYPES),
  stage: optionalChoice(PROJECT_STAGES),
  budget: optionalChoice(BUDGETS),
  timeline: optionalChoice(TIMELINES),
  message: longText,
});

export const careersSchema = Yup.object({
  role: Yup.string()
    .required("Please choose a role")
    .test("open-role", "That role isn’t open right now", (value) =>
      OPEN_ROLES.some(({ title }) => title === value),
    ),
  fullName: name,
  email,
  portfolio: shortText,
  message: longText,
});

export const waitlistSchema = Yup.object({
  fullName: name,
  email,
  university: shortText,
  goal: longText,
});
