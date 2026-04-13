import type { ContactFieldErrors, ContactInput } from "@/types/contact";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizeContactInput(payload: unknown): ContactInput {
  const source = payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {};

  return {
    name: typeof source.name === "string" ? source.name.trim() : "",
    email: typeof source.email === "string" ? source.email.trim() : "",
    message: typeof source.message === "string" ? source.message.trim() : "",
  };
}

export function validateContactInput(input: ContactInput) {
  const errors: ContactFieldErrors = {};

  if (!input.name) {
    errors.name = "Name is required.";
  } else if (input.name.length > 80) {
    errors.name = "Name must be 80 characters or fewer.";
  }

  if (!input.email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(input.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!input.message) {
    errors.message = "Message is required.";
  } else if (input.message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (input.message.length > 2000) {
    errors.message = "Message must be 2000 characters or fewer.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
