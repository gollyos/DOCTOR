import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import About from "@/components/About";
import ClinicTour from "@/components/ClinicTour";
import Services from "@/components/Services";
import OurTeam from "@/components/OurTeam";
import AppointmentBooking from "@/components/AppointmentBooking";
import LocationMap from "@/components/LocationMap";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustBadges />
      <About />
      <ClinicTour />
      <OurTeam />
      <Services />
      <AppointmentBooking />
      <LocationMap />
      <Testimonials />
      <Gallery />
      <FAQ />
      <ContactForm />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
