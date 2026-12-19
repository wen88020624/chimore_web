import { toMapHref, toTelHref } from "@utils/contact-links";
import { COMPANY_NAME, FACEBOOK_URL, OFFICES } from "@utils/site-constants";
import Link from "next/link";
import styles from "./Footer.module.scss";
import { FacebookIcon } from "./icons";

const footerLinks = [
  { href: "/intro", label: "公司簡介" },
  { href: "/service", label: "服務項目" },
  { href: "/projects", label: "案例實績" },
  { href: "/contact", label: "聯絡我們" },
];

export default function Footer() {
  return (
    <footer className={styles.siteFooter}>
      <div className={styles.footerInner}>
        <div>
          <p className={styles.name}>{COMPANY_NAME}</p>
          {OFFICES.map((office) => (
            <address key={office.id} className={styles.office}>
              <a
                href={toMapHref(office.mapQuery || office.address)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {office.address}
              </a>
              {office.phone && (
                <a href={toTelHref(office.phone)}>{office.phone}</a>
              )}
              {office.email && (
                <a href={`mailto:${office.email}`}>{office.email}</a>
              )}
            </address>
          ))}
        </div>
        <nav aria-label="頁尾選單" className={styles.footerNav}>
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          {FACEBOOK_URL && (
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
              <FacebookIcon size={20} /> Facebook
            </a>
          )}
        </nav>
      </div>
      <p className={styles.copyright} suppressHydrationWarning>
        © {new Date().getFullYear()} {COMPANY_NAME}
      </p>
    </footer>
  );
}
