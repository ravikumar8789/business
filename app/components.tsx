import Link from "next/link";
import { demos } from "@/lib/demos";
import { contact } from "@/lib/contact";
import s from "./site.module.css";

export const SITE_FONTS =
  "https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Inter:wght@400;600;800&display=swap";

export function DemoCards() {
  return (
    <div className={s.cards}>
      {demos.map((d) => (
        <Link key={d.slug} className={s.card} href={`/websites/${d.slug}`}>
          <span className={s.tag}>{d.category}</span>
          <h3>{d.name}</h3>
          <p>{d.summary}</p>
          <span className={s.go}>Open website →</span>
        </Link>
      ))}
    </div>
  );
}

export function Contact() {
  return (
    <div className={s.contact}>
      <a className={s.btn} href={contact.whatsappLink}>WhatsApp {contact.whatsappDisplay}</a>
      <a className={s.btnAlt} href={`mailto:${contact.email}`}>{contact.email}</a>
    </div>
  );
}
