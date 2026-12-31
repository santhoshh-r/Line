import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main id="main-content" className="missing">
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>This link doesn’t lead to a page on Aura Phone’s website.</p>
        <Link className="action" href="/">
          Back to Aura Phone
        </Link>
      </div>
    </main>
  );
}
