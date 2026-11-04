import Link from "next/link";
import "./not-found.css";

export default function NotFound() {
  return (
    <main className="not-found" role="main" aria-live="polite">
      <div className="not-found__glow not-found__glow--one" aria-hidden="true" />
      <div className="not-found__glow not-found__glow--two" aria-hidden="true" />
      <div className="not-found__orb" aria-hidden="true" />

      <div className="not-found__content">
        <span className="not-found__badge">404 error</span>
        <h1 className="not-found__title" aria-label="404">
          404
        </h1>
        <p className="not-found__message">
          The page you were looking for does not exist or may have moved.
        </p>

        <div className="not-found__actions">
          <Link href="/" className="not-found__button not-found__button--primary">
            Go back home
          </Link>
          <Link href="/products" className="not-found__button not-found__button--secondary">
            Explore products
          </Link>
        </div>
      </div>
    </main>
  );
}
