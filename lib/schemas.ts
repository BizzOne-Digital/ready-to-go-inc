import { z } from "zod";
import { MAX_BASKET } from "./constants";

export const tripTypes = ["One-Way", "Round Trip"] as const;
export const paymentMethods = ["Credit / Debit Card", "PayPal", "Bank Transfer", "Cash"] as const;
export const NO_PREFERENCE = "no-preference";


const line = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `Enter ${label}.`)
    .max(max, `Keep this under ${max} characters.`)
    .regex(/^[^\r\n]*$/, "Use a single line.");

const fullName = line("your full name", 80).min(2, "Enter your full name.").regex(/^[^<>:/@]*$/, "Remove special characters from your name.");
const email = z.string().trim().max(254).pipe(z.email("Enter a valid email address."));
const phone = z
  .string()
  .trim()
  .regex(/^[+()\d\s.-]*$/, "Enter a valid phone number.")
  .refine((v) => {
    const digits = v.replace(/\D/g, "").length;
    return digits >= 7 && digits <= 15;
  }, "Enter a valid phone number.");

/** Current date in New York as YYYY-MM-DD, so client and server agree. */
export const todayInNewYork = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());

export const quoteSchema = z.object({
  fullName,
  email,
  phone,
  service: z.string().min(1, "Select a service."),
  preferredVehicle: z.string().min(1, "Select a vehicle, or let us recommend one."),
  pickupLocation: line("a pickup location", 200),
  dropoffLocation: line("a drop-off location", 200),
  pickupDate: z.iso
    .date("Select a pickup date.")
    .refine((d) => d >= todayInNewYork(), "Select today or a later date."),
  pickupTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Select a pickup time."),
  passengers: z.coerce
    .number("Enter the number of passengers.")
    .int("Enter a whole number.")
    .min(1, "Enter at least 1 passenger.")
    .max(200, "Call us for groups larger than 200."),
  tripType: z.enum(tripTypes, "Select a trip type."),
  requirements: z.string().trim().max(2000, "Keep this under 2,000 characters."),
  paymentMethod: z.enum(paymentMethods, "Select a payment preference."),
});

export const contactSchema = z.object({
  fullName,
  email,
  phone,
  subject: line("a subject", 120),
  message: z
    .string()
    .trim()
    .min(10, "Add a little more detail, at least 10 characters.")
    .max(3000, "Keep this under 3,000 characters."),
});

/** Added by the client on submit; never shown to visitors. */
export const spamFields = {
  referenceCode: z.string().max(200).default(""),
  elapsedMs: z.number().nonnegative(),
};

export const quoteRequestSchema = quoteSchema.extend({
  ...spamFields,
  basket: z.array(z.string().max(120)).max(MAX_BASKET).default([]),
});
export const contactRequestSchema = contactSchema.extend(spamFields);

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteValues = z.output<typeof quoteSchema>;
export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;
