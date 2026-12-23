import { handleForm } from "@/lib/form-handler";
import { sendSubmission } from "@/lib/mailer";
import { contactRequestSchema } from "@/lib/schemas";

export const runtime = "nodejs";

export function POST(request: Request) {
  return handleForm(request, "contact", contactRequestSchema, async (data) => {
    await sendSubmission({
      customer: { name: data.fullName, email: data.email },
      internal: {
        subject: `Website inquiry: ${data.subject}`,
        heading: "New contact inquiry",
        intro: "Reply to this email to respond to the client directly.",
        rows: [
          ["Name", data.fullName],
          ["Email", data.email],
          ["Phone", data.phone],
          ["Subject", data.subject],
          ["Message", data.message],
        ],
      },
      acknowledgment: {
        subject: "We received your message",
        heading: `Thank you, ${data.fullName}`,
        intro: "Your message has reached our team and we will respond personally.",
        rows: [],
      },
    });
  });
}
