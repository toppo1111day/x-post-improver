import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description: "Service description and architecture principles.",
};

export default function AboutPage() {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">About This Starter</h1>
        <p className="max-w-2xl text-gray-600">
          This project is a personal rapid MVP starter focused on speed, simplicity, and
          production-ready defaults.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent>
            <CardTitle>What It Optimizes</CardTitle>
            <CardDescription>
              Fast setup, clear boundaries, and no unnecessary dependencies.
            </CardDescription>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <CardTitle>How It Scales</CardTitle>
            <CardDescription>
              Business logic lives in features, while app-level routes stay lightweight.
            </CardDescription>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
