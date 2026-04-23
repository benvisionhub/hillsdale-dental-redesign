import { AboutPreview } from "./components/AboutPreview";
import { CTABanner } from "./components/CTABanner";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ProvidersPreview } from "./components/ProvidersPreview";
import { ServicesPreview } from "./components/ServicesPreview";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { TrustSignalsStrip } from "./components/TrustSignalsStrip";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustSignalsStrip />
        <ServicesPreview />
        <AboutPreview />
        <TestimonialsSection />
        <ProvidersPreview />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
