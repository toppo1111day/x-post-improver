import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for this site.",
};

export default function TermsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">Terms of Service</h1>
      <div className="space-y-3 text-gray-700">
        <p>This service is provided as-is for evaluating and launching MVP ideas.</p>
        <p>
          You agree not to misuse the service, submit harmful content, or attempt unauthorized
          access.
        </p>
        <p>These terms may be updated as the project evolves.</p>
      </div>
    </section>
  );
}
