import { services } from "@/data/services";
import { getVehicle } from "@/data/vehicles";
import { handleForm } from "@/lib/form-handler";
import { sendSubmission } from "@/lib/mailer";
import { NO_PREFERENCE, quoteRequestSchema } from "@/lib/schemas";

export const runtime = "nodejs";

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

const formatTime = (time: string) =>
  new Intl.DateTimeFormat("en-US", { timeStyle: "short", timeZone: "UTC" }).format(new Date(`2000-01-01T${time}:00Z`));

export function POST(request: Request) {
  return handleForm(request, "quote", quoteRequestSchema, async (data) => {
    const service = services.find((s) => s.slug === data.service);
    if (!service) return { service: "Select a service." };

    const preferred = getVehicle(data.preferredVehicle);
    if (!preferred && data.preferredVehicle !== NO_PREFERENCE) {
      return { preferredVehicle: "Select a vehicle, or let us recommend one." };
    }

    const vehicle = preferred?.name ?? "Please recommend a vehicle";
    const basket = [...new Set(data.basket)].flatMap((slug) => getVehicle(slug)?.name ?? []);
    const trip: [string, string][] = [
      ["Service", service.title],
      ["Preferred vehicle", vehicle],
      ["Pickup date", formatDate(data.pickupDate)],
      ["Pickup time", formatTime(data.pickupTime)],
      ["Passengers", String(data.passengers)],
      ["Trip type", data.tripType],
      ["Payment preference", data.paymentMethod],
    ];

    await sendSubmission({
      customer: { name: data.fullName, email: data.email },
      internal: {
        subject: `Quote request: ${service.title}, ${data.pickupDate}`,
        heading: "New quote request",
        intro: "Reply to this email to send the client their quote.",
        rows: [
          ["Name", data.fullName],
          ["Email", data.email],
          ["Phone", data.phone],
          ...trip,
          ["Pickup location", data.pickupLocation],
          ["Drop-off location", data.dropoffLocation],
          ["Quote basket", basket.join("\n") || "None selected"],
          ["Additional requirements", data.requirements || "None"],
        ],
      },
      // Free-text fields are left out so this email cannot be used to relay spam.
      acknowledgment: {
        subject: "We received your quote request",
        heading: `Thank you, ${data.fullName}`,
        intro:
          "Our team is reviewing your request and will reply with a custom quote. Nothing is charged until you approve it.",
        rows: trip,
      },
    });
  });
}
