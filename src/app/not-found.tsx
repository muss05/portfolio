import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-muted">The link may be broken or the page may have moved.</p>
      <Link href="/" className="button mt-6">
        Go to the home page
      </Link>
    </main>
  );
}
