import { Layout } from "./layout/layout";
import { Navbar } from "./components/Navbar/navbar";
import { HeroSection } from "./components/sections/HeroSection";
import { TrustBar } from "./components/sections/TrustBar";
import { ServicesSection } from "./components/sections/ServicesSection";
import { HowItWorks } from "./components/sections/HowItWorks";
import { TripsSection } from "./components/sections/TripsSection";
import { FleetSection } from "./components/sections/FleetSection";
import { CoverageSection } from "./components/sections/CoverageSection";
import { WhyUsSection } from "./components/sections/WhyUsSection";
import { FaqSection } from "./components/sections/FaqSection";
import { ContactSection } from "./components/sections/ContactSection";
import { Footer } from "./components/Footer/footer";
import { FloatingCta } from "./components/ui/FloatingCta";
import { BackgroundDecor } from "./components/ui/BackgroundDecor";

function App() {
  return (
    <Layout>
      <BackgroundDecor />
      <Navbar />
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <HowItWorks />
      <TripsSection />
      <FleetSection />
      <CoverageSection />
      <WhyUsSection />
      <FaqSection />
      <ContactSection />
      <Footer />
      <FloatingCta />
    </Layout>
  );
}

export default App;
