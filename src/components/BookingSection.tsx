import { useLanguage } from "@/context/LanguageContext";
import WhatsAppButton from "@/components/WhatsAppButton";

// Só o contato: sem preço nem condições na página.
const BookingSection = () => {
  const { t } = useLanguage();

  return (
    <section className="px-5 py-16 text-center md:py-24">
      <WhatsAppButton label={t.booking.cta} className="px-8 py-4 text-lg" />
    </section>
  );
};

export default BookingSection;
