import Hero from "@/components/sections/Hero";
import AboutTrust from "@/components/sections/AboutTrust";
import GuruSection from "@/components/sections/GuruSection";
import EventsSection from "@/components/sections/EventsSection";
import DonationSection from "@/components/sections/DonationSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutTrust />
      <GuruSection />
      <EventsSection />
      <DonationSection />
      <TestimonialsSection />
    </main>
  );
}
