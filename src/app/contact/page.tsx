import type { Metadata } from "next";
import { ContactForm } from "@/features/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send us your inquiry through the contact form.",
};

export default function ContactPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
        <p className="max-w-xl text-gray-600">
          Have feedback or a new idea? Send a message and it will be stored in Supabase.
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
