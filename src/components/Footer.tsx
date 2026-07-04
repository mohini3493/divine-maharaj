import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { FaInstagram, FaYoutube, FaFacebookF } from "react-icons/fa6";
import { NAV_LINKS, SITE, SOCIALS } from "@/lib/data";

const SOCIAL_ICONS = [
  { icon: FaInstagram, href: SOCIALS.instagram, label: "Instagram" },
  { icon: FaYoutube, href: SOCIALS.youtube, label: "YouTube" },
  { icon: FaFacebookF, href: SOCIALS.facebook, label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-maroon-deep to-black text-cream-soft">
      <div className="overflow-hidden border-b border-gold/15 bg-black/20 py-3">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-sanskrit text-sm text-gold-soft/80">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i}>ॐ नमो भगवते वासुदेवाय • हरे कृष्ण हरे राम •</span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Shri Hari Dham Sanatan Trust logo"
                width={76}
                height={76}
                className="h-[4.5rem] w-[4.5rem] rounded-full"
              />
              <div>
                <p className="font-display text-sm font-bold text-gold-soft">Shri Hari Dham</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-cream-soft/60">Sanatan Trust</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream-soft/60">
              A sacred sanctuary serving Sanatan Dharma through devotion, seva and selfless
              upliftment.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-gold-soft">Explore</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cream-soft/70 transition-colors hover:text-gold-soft">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#donate" className="text-sm text-cream-soft/70 transition-colors hover:text-gold-soft">
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-gold-soft">Contact</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-cream-soft/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-light" /> {SITE.address}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-saffron-light" /> {SITE.email}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-saffron-light" /> {SITE.phone}
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-gold-soft">Follow Guruji</p>
            <div className="mt-4 flex gap-3">
              {SOCIAL_ICONS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-gold-soft transition-all hover:-translate-y-1 hover:bg-gold hover:text-maroon-deep hover:shadow-[0_0_20px_rgba(244,196,48,0.5)]"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-6 font-sanskrit text-sm text-gold-soft/80">सर्वे भवन्तु सुखिनः</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-cream-soft/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Shri Hari Dham Sanatan Trust. All rights reserved.</p>
          <p className="font-sanskrit text-cream-soft/40">॥ इति शम् ॥</p>
        </div>
      </div>
    </footer>
  );
}
