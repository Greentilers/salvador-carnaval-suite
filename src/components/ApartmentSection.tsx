import { useLanguage } from "@/context/LanguageContext";

const ApartmentSection = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
            {t.apartment.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{t.apartment.subtitle}</p>
        </div>
        <ul className="gap-x-10 sm:columns-2">
          {t.apartment.amenities.map((item) => (
            <li key={item} className="break-inside-avoid border-b border-primary/15 py-3">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ApartmentSection;
