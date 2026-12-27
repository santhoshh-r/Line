import Link from "next/link";
export default function NotFoundPage() {
  return (
    <main id="main-content" className="scene missing">
      <div className="wrap">
        <h1>Page not found</h1>
        <p>This link doesn’t lead to a page on Line’s website.</p>
        <Link className="action" href="/">Back to Line</Link>
      </div>
    </main>
  );
}
