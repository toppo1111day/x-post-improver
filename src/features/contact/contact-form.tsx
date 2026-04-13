"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ErrorMessage } from "@/components/ui/error-message";
import { Input } from "@/components/ui/input";
import { LoadingState } from "@/components/ui/loading-state";
import { Textarea } from "@/components/ui/textarea";
import type {
  ContactApiError,
  ContactApiSuccess,
  ContactFieldErrors,
  ContactInput,
} from "@/types/contact";
import { sanitizeContactInput, validateContactInput } from "./validation";

const initialValues: ContactInput = {
  name: "",
  email: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const isFormValid = useMemo(() => {
    const result = validateContactInput(values);
    return result.isValid;
  }, [values]);

  function updateField(field: keyof ContactInput, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage(null);
    setSubmitError(null);

    const sanitized = sanitizeContactInput(values);
    const validation = validateContactInput(sanitized);

    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      setSubmitError("Please correct the errors in the form.");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sanitized),
      });

      const data = (await response.json()) as ContactApiSuccess | ContactApiError;

      if (!response.ok) {
        throw new Error("error" in data ? data.error : "Failed to send message.");
      }

      if (!("message" in data)) {
        throw new Error("Unexpected API response.");
      }

      setValues(initialValues);
      setSuccessMessage(data.message);
      setSubmitError(null);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to send message.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div className="space-y-1">
            <label htmlFor="name" className="text-sm font-medium text-gray-700">
              Name
            </label>
            <Input
              id="name"
              name="name"
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Your name"
              autoComplete="name"
              maxLength={80}
              required
            />
            {fieldErrors.name && <ErrorMessage message={fieldErrors.name} />}
          </div>

          <div className="space-y-1">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
            {fieldErrors.email && <ErrorMessage message={fieldErrors.email} />}
          </div>

          <div className="space-y-1">
            <label htmlFor="message" className="text-sm font-medium text-gray-700">
              Message
            </label>
            <Textarea
              id="message"
              name="message"
              value={values.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="Tell us about your idea..."
              minLength={10}
              maxLength={2000}
              required
            />
            {fieldErrors.message && <ErrorMessage message={fieldErrors.message} />}
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" disabled={isSubmitting || !isFormValid}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
            {isSubmitting && <LoadingState text="Submitting your message..." />}
          </div>

          {successMessage && (
            <p className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
              {successMessage}
            </p>
          )}

          {submitError && <ErrorMessage message={submitError} />}
        </form>
      </CardContent>
    </Card>
  );
}
