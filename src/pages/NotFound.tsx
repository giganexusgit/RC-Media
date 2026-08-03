// pages/NotFound.tsx

import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="container-x flex min-h-screen items-center justify-center py-20">
      <div className="text-center">

        <p className="text-sm uppercase tracking-widest text-muted-foreground">
          Error 404
        </p>

        <h1 className="mt-5 font-display text-6xl font-medium">
          Page not found
        </h1>

        <p className="mx-auto mt-5 max-w-md text-muted-foreground">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition hover:bg-black/90"
        >
          Back to Home
        </Link>

      </div>
    </main>
  );
}