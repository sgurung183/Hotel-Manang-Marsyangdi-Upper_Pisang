import Link from "next/link";
import { footerNav, hotel, inquiryPath } from "@/content/site";

export function SiteFooter() {
  return (
    <footer>
      <Link className="brand brand-footer" href="/">
        <span className="brand-copy">
          <strong>{hotel.name}</strong>
          <small>{hotel.locationTagline}</small>
        </span>
      </Link>

      <nav className="footer-nav" aria-label="Footer">
        {footerNav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>

      <p>© {hotel.name}</p>
      <Link href={inquiryPath}>Reservations</Link>
    </footer>
  );
}
