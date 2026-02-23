"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-4xl font-semibold">Something went wrong</h1>
        <p className="text-neutral-600">
          An unexpected error occurred. Please try again or return to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button onClick={() => reset()}>Try Again</Button>
          <Button asChild variant="outline">
            <a href="/">Back to Home</a>
          </Button>
        </div>
        <p className="text-xs text-neutral-500">{error.message}</p>
      </div>
    </main>
  );
}
