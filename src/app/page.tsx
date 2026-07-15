import Hero from "@/components/Hero";
import InfoStrip from "@/components/InfoStrip";
import AboutTherapy from "@/components/AboutTherapy";
import Services from "@/components/Services";
import Approach from "@/components/Approach";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import About from "@/components/About";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <InfoStrip />
      <AboutTherapy />
      <Services />
      <Approach />
      <Testimonials />
      <FAQ />
      <About />
      <ContactForm />
      <Footer />
    </>
  );
}
