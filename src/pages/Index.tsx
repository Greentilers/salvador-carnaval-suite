import HeroSection from "@/components/HeroSection";
import GallerySection from "@/components/GallerySection";
import ApartmentSection from "@/components/ApartmentSection";
import LocationSection from "@/components/LocationSection";
import AvailabilitySection from "@/components/AvailabilitySection";
import BookingSection from "@/components/BookingSection";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main>
      <HeroSection />
      <GallerySection />
      <ApartmentSection />
      <LocationSection />
      <AvailabilitySection />
      <BookingSection />
      <WhatsAppButton className="fixed bottom-5 right-5 z-40 p-4 shadow-xl" />
    </main>
  );
};

export default Index;
