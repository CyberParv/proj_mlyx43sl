import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-4xl font-semibold">Page not found</h1>
        <p className="text-neutral-600">
          The page you’re looking for doesn’t exist. Explore our work or return home.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild>
            <a href="/projects">View Projects</a>
          </Button>
          <Button asChild variant="outline">
            <a href="/">Back to Home</a>
          </Button>
        </div>
      </div>
    </main>
  );
}
