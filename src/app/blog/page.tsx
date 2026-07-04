import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import ArtPanel from "@/components/decorative/ArtPanel";
import { BLOG_POSTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog | Shri Hari Dham Sanatan Trust",
  description:
    "Reflections on Sanatan Dharma, bhakti, seva and satsang from Shri Hari Dham Sanatan Trust.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export default function BlogPage() {
  return (
    <main>
      <PageHero
        eyebrowHi="विचार"
        title="Blog &"
        titleAccent="Reflections"
        subtitle="Writings on Sanatan Dharma, bhakti, seva and the wisdom shared through Guruji's satsang."
      />

      <section className="bg-cream-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post, i) => (
              <ScrollReveal key={post.title} delay={(i % 3) * 0.1}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-maroon/10 bg-white/80 shadow-sm shadow-maroon/5 transition-shadow hover:shadow-xl hover:shadow-saffron/10">
                  <ArtPanel icon={post.icon} label={post.category} variant={post.variant} className="aspect-[16/10] w-full !rounded-none" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex items-center gap-2 text-xs text-ink-soft">
                      <CalendarDays className="h-3.5 w-3.5 text-saffron" />
                      {formatDate(post.date)}
                    </div>
                    <h2 className="font-display text-lg font-semibold leading-snug text-ink">{post.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
                    <span className="mt-4 text-sm font-semibold text-saffron">Read More →</span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.2} className="mt-14 text-center">
            <p className="font-sanskrit text-lg text-saffron">अधिक लेख शीघ्र प्रकाशित होंगे</p>
            <p className="mt-1 text-sm text-ink-soft">More articles coming soon.</p>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
