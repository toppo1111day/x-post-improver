import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="site-container flex flex-col items-start justify-between gap-4 py-6 text-sm text-gray-600 sm:flex-row sm:items-center">
        <p>© {year} Rapid MVP Starter</p>
        <div className="flex items-center gap-4">
          <Link className="hover:text-gray-900" href="/privacy">
            Privacy
          </Link>
          <Link className="hover:text-gray-900" href="/terms">
            Terms
          </Link>
          <Link className="hover:text-gray-900" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
