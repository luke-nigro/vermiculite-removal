import Hero from "@/components/sections/Hero";
import BestSystem from "@/components/sections/BestSystem";
import MassSave from "@/components/sections/MassSave";
import TrustCenter from "@/components/sections/TrustCenter";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import ContactForm from "@/components/forms/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <BestSystem />
      <MassSave />
      <TrustCenter />
      <Testimonials />
      <FAQ />
      <ContactForm />
    </>
  );
}
