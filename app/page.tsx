import HeroSection from "@/components/herosection";
import PropertySection from "@/components/propertysection";
import FeaturedLocations from "@/components/featuredlocations";
import ServiceSection from "@/components/servicesection";
import WorkSection from "@/components/worksection";
import Testimonials from "@/components/testimonials";
import ContactSection from "@/components/contactsection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PropertySection />
      <FeaturedLocations />
      <ServiceSection />
      <WorkSection />
      <Testimonials />
      <ContactSection />
    </>
  );
}