import Link from "next/link";
import { navigation, siteData } from "@/lib/site-data";
import { useLanguage } from "@/lib/language";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div>
        <h2>{siteData.name}</h2>
        <p>{t(siteData.tagline)}</p>
        <a
          className="footer-map-link"
          href={siteData.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("Visit Niwasa Villa location in Google Maps")}
        >
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </span>
          <b>{t("Visit Us")}</b>
        </a>
        <div className="footer-social">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Instagram"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle className="footer-social-dot" cx="17.5" cy="6.5" r="1" />
            </svg>
          </a>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Facebook"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V10H7v3h2.8v8h3.7Z" />
            </svg>
          </a>
        </div>
      </div>

      <div>
        <h3>{t("Quick Links")}</h3>
        {navigation.map((item) => (
          <Link key={item.href} href={item.href}>
            {t(item.name)}
          </Link>
        ))}
      </div>

      <div>
        <h3>{t("Contact")}</h3>
        <div className="footer-contact">
          <a
            className="footer-contact-item"
            href={siteData.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            {siteData.address}
          </a>
          <a
            className="footer-contact-item"
            href={`tel:${siteData.phone.replace(/[^+\d]/g, "")}`}
          >
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M21 16.4v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.8 3.2 2 2 0 0 1 3.8 1h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.7 9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2.5Z" />
              </svg>
            </span>
            {siteData.phone}
          </a>
          <a
            className="footer-contact-item"
            href={`mailto:${siteData.email}`}
          >
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
                <path d="m3.5 6 8.5 7 8.5-7" />
              </svg>
            </span>
            {siteData.email}
          </a>
        </div>
      </div>

      <p className="copyright">
        © 2026 Niwasa Villa. {t("All rights reserved.")}
        <span aria-hidden="true"> | </span>
        {t("Developed by")}{" "}
        <a
          href="https://www.kashyap.me"
          target="_blank"
          rel="noopener noreferrer"
        >
          Prince
        </a>
      </p>
    </footer>
  );
}