import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/contactSchema";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid form submission.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.LEAD_WEBHOOK_URL;

    if (!webhookUrl) {
      if (process.env.NODE_ENV !== "production") {
        console.log("Contact form submission (dev):", parsed.data);
        return NextResponse.json({ ok: true });
      }

      return NextResponse.json(
        { error: "Lead intake is not configured. Please call us directly." },
        { status: 503 }
      );
    }

    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
    });

    if (!webhookResponse.ok) {
      return NextResponse.json(
        { error: "Unable to process your request right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error while processing the form." },
      { status: 500 }
    );
  }
}
