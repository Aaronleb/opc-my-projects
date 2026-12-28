import Link from "next/link";

export default function EnNotFound() {
  return (
    <main id="main-content" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-7 lg:px-12">
      <h1 className="text-3xl font-semibold text-ink">Page not found</h1>
      <p className="mt-3 text-muted">This URL does not match a portfolio page.</p>
      <Link href="/en/" className="mt-6 inline-flex text-sm font-semibold text-accent underline-offset-4 hover:underline">
        Back to the English homepage
      </Link>
    </main>
  );
}
