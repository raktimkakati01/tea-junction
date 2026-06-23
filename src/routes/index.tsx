import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Features } from "@/components/Features";
import { Gallery } from "@/components/Gallery";
import { QuoteBanner } from "@/components/QuoteBanner";
import { VisitUs } from "@/components/VisitUs";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tea Junction · Guwahati's Favourite Tea Destination" },
      {
        name: "description",
        content:
          "Tea Junction is a cozy tea café in Guwahati, Assam — serving the finest Assam teas, artisan brews, and authentic local flavours.",
      },
      { property: "og:title", content: "Tea Junction · Guwahati's Favourite Tea Destination" },
      {
        property: "og:description",
        content:
          "A warm haven inspired by Assam's legendary tea culture. Come experience the true taste of Assam.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Features />
      <Gallery />
      <QuoteBanner />
      <VisitUs />
      <Footer />
    </main>
  );
}
