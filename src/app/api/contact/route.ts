import { NextResponse } from "next/server";
import { createContactMessage } from "@/features/contact/contact-service";
import { sanitizeContactInput, validateContactInput } from "@/features/contact/validation";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const input = sanitizeContactInput(payload);
  const validation = validateContactInput(input);

  if (!validation.isValid) {
    const firstError = Object.values(validation.errors)[0] ?? "Invalid input.";
    return NextResponse.json({ error: firstError }, { status: 400 });
  }

  try {
    await createContactMessage(input);
    return NextResponse.json({ message: "Your message has been sent." }, { status: 201 });
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while saving your message." },
      { status: 500 },
    );
  }
}
