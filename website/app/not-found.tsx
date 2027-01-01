import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main id="main-content" className="missing">
      <div className="wrap">
        <h1>Page not found</h1>
        <p>This link doesn’t lead to a page on Aura Phone’s website.</p>
        <Link className="action action-text-only" href="/">
          <span className="action-label">Back to Aura Phone</span>
        </Link>
      </div>
    </main>
  );
}
