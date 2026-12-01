import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) {
      fieldErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (message.length < 10) {
      fieldErrors.message =
        "Please write a message of at least 10 characters.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // No external SMTP or third-party mail API credentials are configured in this static/local setup.
    // Return an honest fallback response so the client invokes a pre-filled mailto: draft.
    const mailtoSubject = encodeURIComponent(
      subject
        ? `Portfolio Enquiry (${subject}) — ${name}`
        : `Portfolio Enquiry from ${name}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n${
        subject ? `Topic: ${subject}\n` : ""
      }\n${message}`
    );

    return NextResponse.json(
      {
        ok: true,
        deliveredDirectly: false,
        fallback: "mailto",
        mailtoUrl: `mailto:flimedbyom1126@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`,
        message:
          "Enquiry validated. Because no server mail service is connected, your default email client is being opened with your pre-filled message.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process your request. Please try again or email directly.",
      },
      { status: 400 }
    );
  }
}
