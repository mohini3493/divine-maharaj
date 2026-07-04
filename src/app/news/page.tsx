import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import NewsGrid from "@/components/NewsGrid";

export const metadata: Metadata = {
  title: "News & Media | Shri Hari Dham Sanatan Trust",
  description:
    "Shri Hari Dham Sanatan Trust in the news — press coverage of mass weddings, Ganga Mahotsav, satsang and Mahamandaleshwar Vinayanand Giri Ji's initiatives.",
};

export default function NewsPage() {
  return (
    <main>
      <PageHero
        eyebrowHi="मीडिया कवरेज"
        title="News &"
        titleAccent="Media"
        subtitle="Press coverage of the trust's seva initiatives, mass weddings, Ganga Mahotsav and Guruji's messages — as featured across leading newspapers."
      />

      <section className="bg-cream-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <NewsGrid />
        </div>
      </section>
    </main>
  );
}
