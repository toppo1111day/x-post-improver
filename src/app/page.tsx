import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <section className="space-y-10">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Rapid MVP Starter</h1>
        <p className="max-w-2xl text-lg text-gray-600">
          Launch small web services in minutes with a minimal, production-ready Next.js and Supabase
          foundation.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Start with Contact Flow</Button>
          <Button href="/about" variant="secondary">
            Learn More
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent>
            <CardTitle>Simple Architecture</CardTitle>
            <CardDescription>
              Clean folder structure designed for fast iteration and easy extension.
            </CardDescription>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <CardTitle>Supabase Ready</CardTitle>
            <CardDescription>
              Includes server-side API route and table schema for contact message storage.
            </CardDescription>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <CardTitle>Deploy Fast</CardTitle>
            <CardDescription>
              Built for Vercel with environment-based config and production defaults.
            </CardDescription>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
