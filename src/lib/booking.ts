import { enquiryValues } from "@/content/properties";

/** Shared by the booking form (instant feedback) and the server action (source of truth). */

export const HUB_OPTIONS = [
  { value: "abuja", label: "Abuja" },
  { value: "lagos", label: "Lagos" },
  { value: "sagamu", label: "Sagamu" },
  { value: "virtual", label: "Virtual inspection" },
] as const;

export const TIME_OPTIONS = ["Morning", "Afternoon", "Saturday (10 AM–3 PM)"] as const;

/** Required fields, in the order they appear in the form. */
export const REQUIRED_FIELDS = ["name", "phone", "email", "interest", "consent"] as const;
export type RequiredField = (typeof REQUIRED_FIELDS)[number];
export type FieldErrors = Partial<Record<RequiredField, string>>;

/** Every field the form submits, echoed back after a failed submission so the form refills without JavaScript. */
const SUBMITTED_FIELDS = ["name", "phone", "email", "interest", "hub", "date", "time", "message", "consent"] as const;
export type SubmittedValues = Partial<Record<(typeof SUBMITTED_FIELDS)[number], string>>;

export function readSubmitted(data: FormData): SubmittedValues {
  return Object.fromEntries(SUBMITTED_FIELDS.map((key) => [key, String(data.get(key) ?? "").slice(0, 2000)]));
}

export type BookingState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: FieldErrors;
  values?: SubmittedValues;
};

export const initialBookingState: BookingState = { status: "idle" };

const RULES: Record<RequiredField, (value: string) => string | undefined> = {
  name: (v) => (v.trim().length >= 2 ? undefined : "Please enter your full name."),
  phone: (v) => (v.replace(/[^\d+]/g, "").length >= 7 ? undefined : "Please enter a phone number we can reach you on."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? undefined : "Please enter a valid email address."),
  interest: (v) => (enquiryValues.includes(v) ? undefined : "Please choose what you're interested in."),
  consent: (v) => (v ? undefined : "Please confirm we may contact you about this request."),
};

export const isRequiredField = (name: string): name is RequiredField => name in RULES;

export function validateField(field: RequiredField, value: string) {
  return RULES[field](value);
}

/** Reads the required fields from submitted form data. An unchecked checkbox reads as "". */
export function readRequired(data: FormData): Record<RequiredField, string> {
  const text = (key: string) => String(data.get(key) ?? "").trim();
  return { name: text("name"), phone: text("phone"), email: text("email"), interest: text("interest"), consent: text("consent") };
}

export function validateBooking(values: Record<RequiredField, string>): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of REQUIRED_FIELDS) {
    const error = RULES[field](values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}
