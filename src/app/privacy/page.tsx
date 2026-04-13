import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for this service.",
};

export default function PrivacyPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">Privacy Policy</h1>
      <div className="space-y-3 text-gray-700">
        <p>
          We collect only the information submitted through the contact form: name, email, and
          message.
        </p>
        <p>Submitted data is used solely to review and respond to inquiries.</p>
        <p>If you want your data removed, please contact us and include your email address.</p>
      </div>
    </section>
  );
}
