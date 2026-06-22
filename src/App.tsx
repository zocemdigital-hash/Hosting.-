import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { SymptomsSection } from './components/SymptomsSection';
import { ServicesSection } from './components/ServicesSection';
import { FrameworkSection } from './components/FrameworkSection';
import { SuccessSection } from './components/SuccessSection';
import { AboutSection } from './components/AboutSection';
import { LeadMagnetSection } from './components/LeadMagnetSection';
import { FAQSection } from './components/FAQSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-warm-white">
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <SymptomsSection />
        <ServicesSection />
        <FrameworkSection />
        <SuccessSection />
        <AboutSection />
        <LeadMagnetSection />
        <FAQSection />
        <BookingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
