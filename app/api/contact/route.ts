import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";

type ContactPayload = {
  name: string;
  email: string;
  phone?: string | null;
  projectType: string;
  budget?: string | null;
  timeline?: string | null;
  message: string;
};

async function sendContactNotification(payload: ContactPayload) {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    console.info("CONTACT_WEBHOOK_URL not set. Payload:", payload);
    return { delivered: false, reason: "Webhook not configured" };
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type: "contact_submission",
      receivedAt: new Date().toISOString(),
      payload,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Webhook failed: ${response.status} ${errorText}`);
  }

  return { delivered: true };
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = contactSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid request",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    await sendContactNotification(parsed.data);

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to submit contact form", message },
      { status: 500 }
    );
  }
}
