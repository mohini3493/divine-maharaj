import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaInstagram, FaYoutube, FaFacebookF } from "react-icons/fa6";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";
import { SITE, SOCIALS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us | Shri Hari Dham Sanatan Trust",
  description: "Get in touch with Shri Hari Dham Sanatan Trust — address, phone, email and social links.",
};

const SOCIAL_ICONS = [
  { icon: FaInstagram, href: SOCIALS.instagram, label: "Instagram" },
  { icon: FaYoutube, href: SOCIALS.youtube, label: "YouTube" },
  { icon: FaFacebookF, href: SOCIALS.facebook, label: "Facebook" },
];

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`;

  return (
    <main>
      <PageHero
        eyebrowHi="संपर्क"
        title="Get in"
        titleAccent="Touch"
        subtitle="Reach out for seva, satsang participation, blessings or any query — we would love to hear from you."
      />

      <section className="bg-cream-soft py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <ScrollReveal direction="left" className="flex flex-col gap-8">
            <div className="grid gap-4 sm:grid-cols-1">
              <div className="flex items-start gap-4 rounded-2xl border border-maroon/10 bg-white/80 p-5 shadow-sm shadow-maroon/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron-pale text-maroon">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Address</p>
                  <p className="mt-1 text-sm text-ink">{SITE.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-maroon/10 bg-white/80 p-5 shadow-sm shadow-maroon/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron-pale text-maroon">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Phone</p>
                  <p className="mt-1 text-sm text-ink">{SITE.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-maroon/10 bg-white/80 p-5 shadow-sm shadow-maroon/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron-pale text-maroon">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Email</p>
                  <p className="mt-1 text-sm text-ink">{SITE.email}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {SOCIAL_ICONS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-maroon/15 bg-white/70 text-maroon transition-all hover:-translate-y-1 hover:border-saffron hover:bg-saffron hover:text-white hover:shadow-[0_0_16px_rgba(255,107,0,0.4)]"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-maroon/10 shadow-sm shadow-maroon/5">
              <iframe
                title="Shri Hari Dham location map"
                src={mapSrc}
                className="h-72 w-full grayscale-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.1}>
            <div className="rounded-3xl border border-maroon/10 bg-white/80 p-6 shadow-sm shadow-maroon/5 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-ink">Send a Message</h2>
              <p className="mt-2 text-sm text-ink-soft">
                Fill the form below — it opens your email app pre-filled and ready to send.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
